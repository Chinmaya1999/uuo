export const ARTICLE_CATEGORIES = ["Company news", "Technology insights", "Product updates", "Business articles"];
export const slugifyTitle = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70) || "article";
