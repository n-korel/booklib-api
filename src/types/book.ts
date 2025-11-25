export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  genre?: string;
  publication_year?: number;
  created_at: Date;
}

export interface CreateBookDTO {
  title: string;
  author: string;
  isbn: string;
  genre?: string;
  publication_year?: number;
}

export interface BookFilters {
  author?: string;
  genre?: string;
  year?: number;
  search?: string;
}

export interface BookSortOptions {
  sortBy?: "title" | "author" | "publication_year" | "created_at";
  order?: "ASC" | "DESC";
}
