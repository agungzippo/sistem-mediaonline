export declare class CreateArticleDto {
    title: string;
    content: string;
    excerpt?: string;
    thumbnail?: string;
    published?: boolean;
    metaTitle?: string;
    metaDescription?: string;
    categoryId?: string;
}
export declare class UpdateArticleDto {
    title?: string;
    content?: string;
    excerpt?: string;
    thumbnail?: string;
    published?: boolean;
    metaTitle?: string;
    metaDescription?: string;
    categoryId?: string;
}
