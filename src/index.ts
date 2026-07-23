export { default as SeriesNav } from "./components/SeriesNav"

export const manifest = {
  name: "series-nav",
  displayName: "Series Nav",
  description:
    "Previous/next episode navigation for serialized content, driven by a `next` frontmatter link.",
  version: "1.0.0",
  category: ["component"] as const,
  quartzVersion: ">=5.0.0",
}
