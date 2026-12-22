// Structural contract only. All content is supplied by WordPress ACF.
// Generated from wordpress/acf-json/acf-export-2026-12-21.json: "string" and "boolean"
// are leaf fields, an object is an ACF group and a one-item array is an ACF repeater.
export const packagesShape = {
  "hero": {
    "label": "string",
    "title": "string",
    "highlight": "string",
    "description": "string",
    "primaryButton": "string",
    "secondaryButton": "string",
    "highlights": "string"
  },
  "packages": {
    "label": "string",
    "title": "string",
    "description": "string",
    "fromLabel": "string",
    "includedLabel": "string",
    "plans": [
      {
        "name": "string",
        "label": "string",
        "price": "string",
        "bestFor": "string",
        "description": "string",
        "features": "string",
        "button": "string",
        "featured": "boolean",
        "icon": "string"
      }
    ]
  },
  "comparison": {
    "label": "string",
    "title": "string",
    "description": "string",
    "hint": "string",
    "caption": "string",
    "featureLabel": "string",
    "includedLabel": "string",
    "excludedLabel": "string",
    "note": "string",
    "rows": [
      {
        "feature": "string",
        "values": "string"
      }
    ]
  },
  "faq": {
    "label": "string",
    "title": "string",
    "description": "string",
    "items": [
      {
        "question": "string",
        "answer": "string"
      }
    ]
  },
  "enquiry": {
    "label": "string",
    "title": "string",
    "description": "string",
    "pointsTitle": "string",
    "points": "string",
    "accent": "string",
    "accentIcon": "string",
    "form": {
      "fullName": "string",
      "company": "string",
      "email": "string",
      "phone": "string",
      "optionalLabel": "string",
      "packageLabel": "string",
      "budget": "string",
      "budgetPlaceholder": "string",
      "message": "string",
      "customOption": "string",
      "unsureOption": "string",
      "privacyBefore": "string",
      "privacyText": "string",
      "privacyAfter": "string",
      "privacyUrl": "string",
      "submitButton": "string",
      "sendingText": "string",
      "successMessage": "string",
      "errorMessage": "string",
      "timeoutMessage": "string",
      "validationMessage": "string",
      "formLabel": "string",
      "honeypotLabel": "string"
    }
  },
  "seo": {
    "title": "string",
    "description": "string"
  }
} as const satisfies FieldShape;

type Leaf = "string" | "boolean";
export type FieldShape = { readonly [key: string]: Leaf | FieldShape | readonly [FieldShape] };
type ContentFromShape<T> = {
  -readonly [K in keyof T]: T[K] extends "string" ? string
    : T[K] extends "boolean" ? boolean
    : T[K] extends readonly [infer Row] ? ContentFromShape<Row>[]
    : ContentFromShape<T[K]>;
};
export type PackagesContent = ContentFromShape<typeof packagesShape>;
export type PackagePlan = PackagesContent["packages"]["plans"][number];

function selection(shape: FieldShape): string {
  return Object.entries(shape).map(([key, value]) =>
    typeof value === "string" ? key : `${key} { ${selection(Array.isArray(value) ? value[0] : value as FieldShape)} }`
  ).join("\n");
}

export const PACKAGES_QUERY = `
  query GetPackagesPage($id: ID!, $idType: PageIdType!) {
    page(id: $id, idType: $idType) {
      packagesPage { ${selection(packagesShape)} }
    }
  }
`;

// Separate ACF group "Packages Details Page" (wordpress/acf-json/cwit-packages-details.json),
// fetched on its own so the main page keeps working before that group is imported.
export const packagesDetailsShape = {
  "banner": {
    "label": "string",
    "title": "string",
    "description": "string",
    "backButton": "string",
    "ctaButton": "string"
  },
  "information": {
    "label": "string",
    "title": "string",
    "description": "string",
    "items": [
      {
        "title": "string",
        "description": "string",
        "image": { "node": { "sourceUrl": "string", "altText": "string" } }
      }
    ]
  },
  "benefits": {
    "label": "string",
    "title": "string",
    "description": "string",
    "items": [
      {
        "title": "string",
        "description": "string",
        "icon": "string"
      }
    ]
  },
  "process": {
    "label": "string",
    "title": "string",
    "description": "string",
    "items": [
      {
        "title": "string",
        "subtitle": "string",
        "description": "string",
        "number": "string",
        "icon": "string"
      }
    ]
  },
  "custom": {
    "label": "string",
    "title": "string",
    "description": "string",
    "button": "string",
    "extras": "string"
  },
  "detailsButton": "string"
} as const satisfies FieldShape;
export type PackagesDetailsContent = ContentFromShape<typeof packagesDetailsShape>;

export const PACKAGES_DETAILS_QUERY = `
  query GetPackagesDetails($id: ID!, $idType: PageIdType!) {
    page(id: $id, idType: $idType) {
      packagesDetails { ${selection(packagesDetailsShape)} }
    }
  }
`;
