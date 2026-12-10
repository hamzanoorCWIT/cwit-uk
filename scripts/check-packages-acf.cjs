/* Run: node scripts/check-packages-acf.cjs
 * Validates the import/frontend contract and renders changed CMS values without
 * contacting WordPress or sending enquiries. No extra dependencies required.
 */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const [group] = JSON.parse(fs.readFileSync(path.join(root, "wordpress/acf-json/cwit-packages-page.json"), "utf8"));
// ACF repeaters cannot carry default values: the current copy for them ships here
// and is loaded into WordPress by wordpress/mu-plugins/cwit-packages-migrate.php.
const repeaterContent = JSON.parse(fs.readFileSync(path.join(root, "wordpress/packages-repeater-content.json"), "utf8"));
const repeaterContentFor = { plans: repeaterContent.plans, rows: repeaterContent.rows, "benefits.items": repeaterContent.benefits, "process.items": repeaterContent.process, "faq.items": repeaterContent.faq };
const fieldKeys = new Set();
let leafCount = 0;
function inspect(fields, parent = "") {
  const shape = {}, defaults = {};
  for (const field of fields) {
    assert(!fieldKeys.has(field.key), `Duplicate ACF key: ${field.key}`);
    fieldKeys.add(field.key);
    if (field.type === "tab") continue;
    assert.match(field.graphql_field_name, /^[A-Za-z][A-Za-z0-9_]*$/);
    assert.equal(field.graphql_field_name, field.name);
    assert(!Object.hasOwn(shape, field.name), `Duplicate sibling: ${field.name}`);
    assert.equal(field.show_in_graphql, 1);
    const where = parent ? `${parent}.${field.name}` : field.name;
    if (field.type === "group") {
      const nested = inspect(field.sub_fields, where);
      shape[field.name] = nested.shape;
      defaults[field.name] = nested.defaults;
    } else if (field.type === "repeater") {
      const nested = inspect(field.sub_fields, where);
      field.sub_fields.forEach(sub => assert.equal(sub.parent_repeater, field.key, `${where}.${sub.name} parent_repeater`));
      const rows = repeaterContentFor[where.replace(/^packages\.|^comparison\./, "")];
      assert(Array.isArray(rows) && rows.length, `Missing migration content for repeater ${where}`);
      rows.forEach(row => assert.deepEqual(Object.keys(row).sort(), Object.keys(nested.shape).sort(), `Migration content keys for ${where}`));
      shape[field.name] = [nested.shape];
      defaults[field.name] = rows;
    } else if (field.type === "true_false") {
      shape[field.name] = "boolean";
      defaults[field.name] = Boolean(field.default_value);
      leafCount++;
    } else {
      assert(["text", "textarea", "select"].includes(field.type), `${where}: unsupported ${field.type}`);
      assert.equal(typeof field.default_value, "string");
      if (field.type === "textarea") assert.equal(field.new_lines, "");
      if (field.type === "select") assert(Object.hasOwn(field.choices, field.default_value), `${where} default choice`);
      shape[field.name] = "string";
      defaults[field.name] = field.default_value;
      leafCount++;
    }
  }
  return { shape, defaults };
}
const { shape, defaults } = inspect(group.fields);
assert.equal(group.graphql_type_name, "PackagesPage");
assert.equal(group.graphql_field_name, "packagesPage");
assert.equal(group.map_graphql_types_from_location_rules, 1);
assert.deepEqual(group.graphql_types, ["Page"]);

let mockResult = { data: { page: { packagesPage: defaults } } };
let requested;
const modules = new Map();
function load(relativePath) {
  const filename = path.join(root, relativePath);
  if (modules.has(filename)) return modules.get(filename);
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
    jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true,
  } }).outputText;
  const module = { exports: {} };
  function requireForTest(id) {
    if (id.endsWith(".module.css")) return new Proxy({}, { get: (_, key) => key === "__esModule" ? false : String(key) });
    if (id === "next/link") return { __esModule: true, default: ({ children, ...props }) => React.createElement("a", props, children) };
    if (id.endsWith("wordpress-graphql")) return { getWordPressGraphqlEndpoint: () => "https://wordpress.test/graphql" };
    if (id.endsWith("packages-schema")) return load("app/lib/packages-schema.ts");
    if (id.endsWith("contact-form-config")) return { CONTACT_FORM_FIELD_LIMITS: { fullName: 120, email: 254, phone: 40, company: 120, message: 5000 } };
    return require(id);
  }
  const run = vm.runInNewContext(`(function(require,module,exports){${output}\n})`, {
    console: { ...console, error() {} }, process: { env: {} }, URL, AbortSignal,
    fetch: async (_, options) => {
      requested = options;
      return { ok: true, json: async () => mockResult };
    },
  }, { filename });
  run(requireForTest, module, module.exports);
  modules.set(filename, module.exports);
  return module.exports;
}
function plain(value) { return JSON.parse(JSON.stringify(value)); }
const schema = load("app/lib/packages-schema.ts");
assert.deepEqual(plain(schema.packagesShape), shape, "ACF fields must exactly match the frontend contract");
const api = load("app/lib/packages-api.ts");
const normalisePlain = value => plain(api.normalisePackagesContent(value));
const PackagesPage = load("app/packages/PackagesPage.tsx").default;
assert.deepEqual(plain(api.normalisePackagesContent(defaults)), defaults);
assert.equal(api.normalisePackagesContent(null), null);
assert.equal(api.normalisePackagesContent({}), null);
assert.equal(api.normalisePackagesContent({ hero: { title: " " } }), null);

const edited = structuredClone(defaults);
edited.hero.title = "CMS-controlled headline";
edited.packages.plans[1].price = "£444";
edited.packages.plans[1].features = "First edited feature\n\nSecond edited feature";
edited.faq.items[0].answer = "CMS-controlled FAQ answer";
edited.enquiry.form.submitButton = "Send CMS proposal";
edited.enquiry.form.privacyUrl = "javascript:alert(1)";
edited.custom.extras = "";
edited.packages.plans[3].name = "";
edited.benefits.items[0].title = "";
edited.hero.description = "<script>alert(1)</script>";
const normalised = api.normalisePackagesContent(edited);
assert.equal(normalised.custom.extras, "", "Cleared values must not receive fallback copy");
const markup = renderToStaticMarkup(React.createElement(PackagesPage, { content: normalised }));
for (const text of ["CMS-controlled headline", "£444", "First edited feature", "Second edited feature", "CMS-controlled FAQ answer", "Send CMS proposal"]) assert(markup.includes(text), text);
assert(!markup.includes("Choose Gold"), "Cleared plan must be hidden");
assert(!markup.includes("Professional Brand Presentation"), "Cleared benefit must be hidden");
assert(!markup.includes('href="javascript:'), "Unsafe CMS URL must not be used");
assert(!markup.includes("<script>"), "CMS text must be escaped");
assert(markup.includes("&lt;script&gt;"));
assert.equal((markup.match(/<h1\b/g) || []).length, 1);
assert.equal((markup.match(/<summary>/g) || []).length, 8);
assert.equal(normalisePlain({ hero: { title: "x" }, packages: { plans: { nodes: [{ name: "Node plan" }] } } }).packages.plans[0].name, "Node plan", "Connection-style repeaters are accepted");
assert.equal(normalisePlain({ hero: { title: "x" }, enquiry: { accentIcon: ["star"] } }).enquiry.accentIcon, "star", "List-style select values are accepted");

// Repeaters: add a fifth plan, move the featured flag, forgiving comparison cells.
const grown = structuredClone(defaults);
grown.packages.plans.forEach(plan => { plan.featured = false; });
grown.packages.plans.push({ name: "Platinum", label: "Scale up", price: "£2,499", bestFor: "", description: "", features: "Everything in Gold", button: "Choose Platinum", featured: true, icon: "rocket" });
grown.comparison.rows = [
  { feature: "Lowercase yes", values: "yes\nYES\n\u2713\nincluded\nY" },
  { feature: "Dashes", values: "-\n\u2013\nno\n\nx" },
  { feature: "Short row", values: "Custom text" },
];
grown.process.items[0].number = "A";
grown.benefits.items[1].icon = "none";
grown.faq.items = [...grown.faq.items, { question: "A ninth question?", answer: "Yes." }];
const grownMarkup = renderToStaticMarkup(React.createElement(PackagesPage, { content: api.normalisePackagesContent(grown) }));
assert(grownMarkup.includes("Choose Platinum") && grownMarkup.includes("Platinum — From £2,499"), "A fifth plan renders as a card and a form option");
assert.equal((grownMarkup.match(/class="card featured"/g) || []).length, 1, "Exactly the plan marked featured is highlighted");
assert(/class="card featured".*?Platinum/.test(grownMarkup), "The featured flag follows the CMS, not the plan name");
assert.equal((grownMarkup.match(/<th scope="col"/g) || []).length, 6, "Comparison columns follow the plan list");
const rowCells = feature => grownMarkup.split(`<th scope="row">${feature}</th>`)[1].split("</tr>")[0];
assert.equal((rowCells("Lowercase yes").match(/class="yes"/g) || []).length, 5, "Yes variants show ticks");
assert.equal((rowCells("Dashes").match(/>—</g) || []).length, 5, "Dash variants and blanks show dashes");
assert.equal((rowCells("Short row").match(/<td>/g) || []).length, 5, "Missing cells are filled so the table stays aligned");
assert(grownMarkup.includes("<span>A</span>") && grownMarkup.includes("<span>02</span>"), "Custom and automatic step numbers");
assert.equal((grownMarkup.match(/<summary>/g) || []).length, 9, "FAQ is not capped");
assert.equal((grownMarkup.match(/class="iconBox"/g) || []).length, defaults.benefits.items.length - 1, "No icon hides the benefit icon");

// Everything cleared in WordPress except the required hero title: nothing empty is rendered.
function clearAll(value) {
  if (Array.isArray(value)) return [];
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clearAll(item)]));
  return typeof value === "boolean" ? false : "";
}
const bare = clearAll(defaults);
bare.hero.title = "Only the title";
const bareMarkup = renderToStaticMarkup(React.createElement(PackagesPage, { content: api.normalisePackagesContent(bare) }));
const emptyTags = (bareMarkup.match(/<(p|h2|h3|h4|span|a|li|ul|aside|section|caption|table)\b[^>]*><\/\1>/g) || []);
assert.deepEqual(emptyTags, [], "Cleared fields must not leave empty elements");
assert.equal((bareMarkup.match(/<section\b/g) || []).length, 2, "Only the hero and the enquiry form remain when everything else is empty");
assert(!bareMarkup.includes('href="#plans"'), "No link to a plans section that is not shown");

(async () => {
  assert.deepEqual(plain(await api.fetchPackagesContent()), defaults);
  const body = JSON.parse(requested.body);
  assert.equal(body.variables.id, "/packages/");
  assert.equal(body.variables.idType, "URI");
  assert.equal(requested.next.revalidate, 60);
  assert.equal(body.query, schema.PACKAGES_QUERY);
  mockResult = { data: { page: null } };
  assert.equal(await api.fetchPackagesContent(), null);
  mockResult = { errors: [{ message: 'Cannot query field "packagesPage" on type "Page".' }] };
  assert.equal(await api.fetchPackagesContent(), null, "An unimported group should show the normal missing-page state");
  mockResult = { errors: [{ message: "Unexpected field error" }] };
  await assert.rejects(api.fetchPackagesContent(), /WordPress could not load the Packages fields/);
  console.log(`PASS: ${leafCount} editable fields (plans, rows, benefits, steps and FAQs as repeaters), unique ACF keys, schema parity, CMS edits, cleared fields, safe rendering and GraphQL response handling.`);
})().catch(error => { console.error(error); process.exitCode = 1; });
