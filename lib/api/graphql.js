import { GraphQLClient, gql } from "graphql-request";

// Use environment variable for endpoint
// Make sure you have NEXT_PUBLIC_GRAPHQL_ENDPOINT in your .env.local
const GRAPHQL_ENDPOINT = process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT;

if (!GRAPHQL_ENDPOINT) {
  throw new Error("NEXT_PUBLIC_GRAPHQL_ENDPOINT is not defined in .env.local");
}

const client = new GraphQLClient(GRAPHQL_ENDPOINT);

// Query to fetch posts including content
export const GET_POSTS = gql`
  query GetPosts {
    posts(first: 100) {
      nodes {
        title
        content
        date
        author {
          node {
            name
          }
        }
      }
    }
  }
`;

// Query to fetch general site settings
export const GET_GENERAL_SETTINGS = gql`
  query GetGeneralSettings {
    generalSettings {
      title
      description
    }
  }
`;

export async function fetchPosts() {
  try {
    const data = await client.request(GET_POSTS);
    return data.posts.nodes;
  } catch (error) {
    console.error("GraphQL fetchPosts error:", error);
    return [];
  }
}

export async function fetchGeneralSettings() {
  try {
    const data = await client.request(GET_GENERAL_SETTINGS);
    return data.generalSettings;
  } catch (error) {
    console.error("GraphQL fetchGeneralSettings error:", error);
    return { title: "", description: "" };
  }
}

