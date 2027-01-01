export type Book = {
    id: number;
    title: string;
    author: string;
    category: string;
    tags?: string[]
    cover: string;
    featured?: boolean;
    badge?: string;
};

export const books: Book[] = [] 
{
    id: 1,
}