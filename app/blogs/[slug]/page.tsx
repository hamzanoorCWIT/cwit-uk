import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import DigitalExperienceBanner from "@/app/components/sections/DigitalExperienceBanner";
import Accordion from "@/app/components/sections/Accordion";
import {
  fetchBlogDetailBySlug,
  fetchBlogPosts,
  mapPostToBlogCard,
  type BlogCardItem,
} from "@/app/lib/blog-api";
import { sanitizeCmsHtml } from "@/app/lib/sanitize-cms-html";
import bannerStyles from "@/app/components/sections/digital-experience-banner-tuned.module.css";
import styles from "./BlogDetail.module.css";

async function getRelatedBlogs(currentSlug: string): Promise<BlogCardItem[]> {
  try {
    const response = await fetchBlogPosts(4);
    return (response.data?.posts?.nodes ?? [])
      .filter((node) => node?.slug !== currentSlug)
      .map((node) => mapPostToBlogCard(node))
      .filter((item): item is BlogCardItem => Boolean(item))
      .slice(0, 3);
  } catch {
    return [];
  }
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const slugNorm = slug?.replace(/^\/+|\/+$/g, "").trim();
  if (!slugNorm) notFound();

  const post = await fetchBlogDetailBySlug(slugNorm);
  if (!post) notFound();

  const articleSections = post.articleSections ?? [];
  const relatedBlogs = await getRelatedBlogs(post.slug);
  const faqItems = post.faqs?.map((faq, index) => ({
    id: index + 1,
    title: faq.title,
    content: faq.content,
  }));
  const hasBannerBg = Boolean(post.bannerBackgroundImage?.trim());
  const hasContent = articleSections.length > 0 || relatedBlogs.length > 0;

  return (
    <main className={styles.page}>
      <DigitalExperienceBanner
        title={post.bannerHeading || post.title}
        subtitle={post.badge}
        description={post.excerpt}
        descriptionClassName={styles.bannerDescription}
        titleClassName={styles.bannerTitle}
        className={bannerStyles.tunedBanner}
        backgroundImage={
          hasBannerBg
            ? {
                src: post.bannerBackgroundImage!,
                alt: post.bannerBackgroundImageAlt || "",
              }
            : undefined
        }
      />

      {post.heroImage ? (
        <section className={styles.heroMediaSection} aria-label="Blog feature image">
          <div className={styles.heroMedia}>
            <Image
              src={post.heroImage}
              alt={post.heroImageAlt || post.title}
              className={styles.heroImage}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 95vw"
              unoptimized
            />
          </div>
        </section>
      ) : null}

      {hasContent ? (
        <section className={styles.contentSection}>
          <div className={styles.contentGrid}>
            {articleSections.length > 0 ? (
              <article className={styles.article}>
                {articleSections.map((section, index) => (
                  <div key={`${section.title || "section"}-${index}`} className={styles.articleBlock}>
                    {section.eyebrow ? <p className={styles.eyebrow}>{section.eyebrow}</p> : null}
                    {section.title ? <h2>{section.title}</h2> : null}
                    {section.content ? (
                      <div
                        className={styles.richText}
                        dangerouslySetInnerHTML={{
                          __html: sanitizeCmsHtml(section.content, { rich: true }),
                        }}
                      />
                    ) : null}
                    {section.blocks?.map((block, blockIndex) => (
                      <div
                        key={`${block.title || "block"}-${blockIndex}`}
                        className={styles.articleSubBlock}
                      >
                        {block.title ? <h2>{block.title}</h2> : null}
                        {block.description ? (
                          <div
                            className={styles.richText}
                            dangerouslySetInnerHTML={{
                              __html: sanitizeCmsHtml(block.description, { rich: true }),
                            }}
                          />
                        ) : null}
                      </div>
                    ))}
                    {section.image ? (
                      <figure className={styles.inlineFigure}>
                        <Image
                          src={section.image}
                          alt={section.imageAlt || section.title || post.title}
                          className={styles.inlineImage}
                          fill
                          sizes="(max-width: 1180px) 100vw, 1150px"
                          unoptimized
                        />
                      </figure>
                    ) : null}
                  </div>
                ))}
              </article>
            ) : (
              <div />
            )}
          </div>

          {relatedBlogs.length > 0 ? (
            <section className={styles.relatedSection} aria-label="Related blogs">
              <div className={styles.relatedGrid}>
                {relatedBlogs.map((blog) => (
                  <Link
                    key={blog.link || blog.title}
                    href={blog.link || "/blogs"}
                    className={styles.relatedCard}
                  >
                    <div className={styles.relatedImageWrap}>
                      {blog.image ? (
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          className={styles.relatedImage}
                          fill
                          sizes="(max-width: 820px) 100vw, (max-width: 1180px) 33vw, 452px"
                          unoptimized
                        />
                      ) : null}
                    </div>
                    <div className={styles.relatedBody}>
                      {blog.category ? <p className={styles.relatedCategory}>{blog.category}</p> : null}
                      <h3>{blog.title}</h3>
                      {blog.description ? <p>{blog.description}</p> : null}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </section>
      ) : null}

      {faqItems?.length ? (
        <Accordion
          title={post.faqTitle}
          items={faqItems}
          className={styles.faqSection}
          titleClassName={styles.faqTitle}
        />
      ) : null}
    </main>
  );
}
