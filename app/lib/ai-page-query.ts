// Main content and Stone Reveal cards belong to the AI & Things Page group.
// Query cards separately so a missing card field during the ACF migration
// does not prevent the rest of the page's CMS content from loading.
const MEDIA = `node { sourceUrl mediaItemUrl }`;
const VIDEO = `node { mediaItemUrl sourceUrl link }`;

export const AI_PAGE_QUERY = `query GetAiAndThingsPage($id: ID!) {
  page(id: $id, idType: DATABASE_ID) {
    aiAndThingsPage {
      heroTitle
      heroTrust
      heroDescription
      hero { ${MEDIA} }
      heroUrl
      avatars { image { ${MEDIA} } url }
      stoneRevealHeadline { value }
      stone { ${MEDIA} }
      stoneUrl
      stoneSlab { ${MEDIA} }
      stoneSlabUrl
      beforeSlab { ${MEDIA} }
      beforeSlabUrl
      skyVideo { ${VIDEO} }
      skyVideoUrl
      buildTitle
      buildDescription
      curveGallery { image { ${MEDIA} } url }
      resultsEyebrow
      resultsTitle
      resultsDescription
      metrics { value label }
      labTitle
      labDescription
      labSlides { index title images { image { ${MEDIA} } url } }
      casesTitle
      casesDescription
      casesCtaLabel
      casesUrl
      caseStudies { tag title image { ${MEDIA} } url showRecycleLogo }
      recycleMark { ${MEDIA} }
      recycleMarkUrl
      recycleWordmark { ${MEDIA} }
      recycleWordmarkUrl
      industriesTitle
      industriesDescription
      industriesCtaLabel
      industriesUrl
      industries {
        orbLabel
        orb { ${MEDIA} }
        orbUrl
        orbScribble { ${MEDIA} }
        orbScribbleUrl
        realEstateLabel
        realEstate { ${MEDIA} }
        realEstateUrl
        realEstateScribble { ${MEDIA} }
        realEstateScribbleUrl
        healthcareLabel
        healthcare { ${MEDIA} }
        healthcareUrl
        healthcareScribble { ${MEDIA} }
        healthcareScribbleUrl
      }
      trustedEyebrow
      trustedTitle
      trust { image { ${MEDIA} } url }
      faqEyebrow
      faqTitle
      faqs { question answer }
      ctaTitle
      ctaDescription
      ctaLabel
      ctaUrl
      marquee { image { ${MEDIA} } url }
      navLinks { label href }
      serviceLinks { label href }
      address
      phoneLabel
      phone
      phoneIcon { ${MEDIA} }
      phoneIconUrl
      linkedin
      linkedinIcon { ${MEDIA} }
      linkedinIconUrl
      facebook
      facebookIcon { ${MEDIA} }
      facebookIconUrl
      copyright
      rights
      privacyLabel
      privacyUrl
      termsLabel
      termsUrl
      footerMark { ${MEDIA} }
      footerMarkUrl
    }
  }
}`;

export const AI_STONE_REVEAL_QUERY = `query GetAiStoneReveal($id: ID!) {
  page(id: $id, idType: DATABASE_ID) {
    aiAndThingsPage {
      stoneRevealCards { title body }
    }
  }
}`;
