export const blogCategories = ["book reviews", "frontend blogs", "backend blogs", "legal-tech blogs", "ai engineering blogs"] as const;
export type BlogCategoriesUnion = (typeof blogCategories)[number];
export type Blog =
    {
        title: string,
        slug: string,
        content: string,
        summary: string,
        date: Date,
        category: BlogCategoriesUnion,
        cover: string,
        coverAltText: string
    };