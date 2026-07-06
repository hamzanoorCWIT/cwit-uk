# ACF JSON — Portfolio work-details hero video

**Primary import file:** `acf-export-2026-07-06.json` (full Portfolio Details field group).

Import these fields so the **work-details** page can show a hero **video** (like the home page) or fall back to **backgroundImage**.

GraphQL path (must match):

```
portfolio.portfolioDetails.portfolioDetails.heroVideo
portfolio.portfolioDetails.portfolioDetails.heroVideoUrl
portfolio.portfolioDetails.portfolioDetails.backgroundImage
```

## Import

1. WordPress → **Custom Fields → Tools → Import Field Groups**
2. Choose **`acf-export-2026-07-06.json`**
3. Import (updates existing **Portfolio Details** group if keys match)
4. Confirm **Hero Video** fields appear after **Hero Image**, and **Feature Video** fields after **Feature Image**

## Field behaviour (frontend)

### Hero section

| CMS value | Result |
|-----------|--------|
| `heroVideoUrl` set | Video from URL (priority) |
| `heroVideo` upload set | Video from media library |
| `backgroundImage` only | Static hero image |
| Video + image | Video plays; image used as poster |

### Feature section

| CMS value | Result |
|-----------|--------|
| `featureVideoUrl` set | Video from URL (priority) |
| `featureVideo` upload set | Video from media library |
| `fullWidthBackgroundImage` only | Static feature image |
| Video + image | Video plays; image used as poster |

## WPGraphQL

- Field names: `heroVideo`, `heroVideoUrl`, `backgroundImage`, `featureVideo`, `featureVideoUrl`, `fullWidthBackgroundImage`.

## Test query

```graphql
query TestPortfolioHero($slug: ID!) {
  portfolio(id: $slug, idType: SLUG) {
    portfolioDetails {
      portfolioDetails {
        backgroundImage {
          node {
            sourceUrl
            mediaItemUrl
            altText
          }
        }
        heroVideo {
          node {
            sourceUrl
            mediaItemUrl
          }
        }
        heroVideoUrl
      }
    }
  }
}
```
