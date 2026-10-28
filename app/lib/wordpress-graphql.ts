import { cache } from "react";

/** Server-side WordPress WPGraphQL endpoint. */
export function getWordPressGraphqlEndpoint(): string {
  return (
    process.env.WORDPRESS_GRAPHQL_URL?.trim() ||
    process.env.NEXT_PUBLIC_WP_GRAPHQL_URL?.trim() || ""
  );
}

export type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

export const WORDPRESS_REVALIDATE_SECONDS = 3600;

// React cache only deduplicates within a server render. The existing one-hour
// fetch cache and its content freshness behavior remain unchanged.
const fetchGraphQLResponse = cache(async (endpoint: string, body: string): Promise<GraphQLResponse<unknown>> => {
  const res = await fetch(endpoint, {
    method: "POST",
    next: { revalidate: WORDPRESS_REVALIDATE_SECONDS },
    headers: { "Content-Type": "application/json" },
    body,
  });
  if (!res.ok) {
    throw new Error(`GraphQL request failed with status ${res.status}`);
  }
  return res.json();
});

export async function fetchWordPressGraphQL<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<GraphQLResponse<T>> {
  return fetchGraphQLResponse(
    getWordPressGraphqlEndpoint(),
    JSON.stringify({ query, variables }),
  ) as Promise<GraphQLResponse<T>>;
}
