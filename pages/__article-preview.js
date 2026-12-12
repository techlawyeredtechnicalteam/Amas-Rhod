// TEMPORARY local preview page - delete before committing.
import fs from "fs";
import path from "path";
import BlogPost from "./blog/[slug]";

export async function getServerSideProps({ query }) {
  const lines = fs
    .readFileSync(path.join(process.cwd(), "scripts/sanity/articles-2026-12.ndjson"), "utf8")
    .trim()
    .split("\n");
  const post = JSON.parse(lines[Number(query.n || 0)]);
  return { props: { post } };
}

export default BlogPost;
