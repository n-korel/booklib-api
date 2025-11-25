import { query } from "../database/db";
import {
  Book,
  CreateBookDTO,
  BookFilters,
  BookSortOptions,
} from "../types/book";

export class BookRepository {
  async create(book: CreateBookDTO): Promise<Book> {
    const sql = `
      INSERT INTO books (title, author, isbn, genre, publication_year)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const result = await query(sql, [
      book.title,
      book.author,
      book.isbn,
      book.genre,
      book.publication_year,
    ]);
    return result.rows[0];
  }

  async findAll(
    filters: BookFilters = {},
    sortOptions: BookSortOptions = {},
    limit: number = 50,
    offset: number = 0
  ): Promise<Book[]> {
    let sql = "SELECT * FROM books WHERE 1=1";
    const params: any[] = [];
    let paramIndex = 1;

    if (filters.author) {
      sql += ` AND LOWER(author) LIKE LOWER($${paramIndex})`;
      params.push(`%${filters.author}%`);
      paramIndex++;
    }

    if (filters.genre) {
      sql += ` AND LOWER(genre) = LOWER($${paramIndex})`;
      params.push(filters.genre);
      paramIndex++;
    }

    if (filters.year) {
      sql += ` AND publication_year = $${paramIndex}`;
      params.push(filters.year);
      paramIndex++;
    }

    if (filters.search) {
      sql += ` AND (LOWER(title) LIKE LOWER($${paramIndex}) OR LOWER(author) LIKE LOWER($${
        paramIndex + 1
      }))`;
      params.push(`%${filters.search}%`, `%${filters.search}%`);
      paramIndex += 2;
    }

    const sortBy = sortOptions.sortBy || "created_at";
    const order = sortOptions.order || "DESC";
    sql += ` ORDER BY ${sortBy} ${order}`;

    sql += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const result = await query(sql, params);
    return result.rows;
  }

  async findById(id: number): Promise<Book | null> {
    const result = await query("SELECT * FROM books WHERE id = $1", [id]);
    return result.rows[0] || null;
  }

  async findByIsbn(isbn: string): Promise<Book | null> {
    const result = await query("SELECT * FROM books WHERE isbn = $1", [isbn]);
    return result.rows[0] || null;
  }

  async update(id: number, book: Partial<CreateBookDTO>): Promise<Book | null> {
    const fields: string[] = [];
    const params: any[] = [];
    let paramIndex = 1;

    Object.entries(book).forEach(([key, value]) => {
      if (value !== undefined) {
        fields.push(`${key} = $${paramIndex}`);
        params.push(value);
        paramIndex++;
      }
    });

    if (fields.length === 0) return this.findById(id);

    params.push(id);
    const sql = `UPDATE books SET ${fields.join(
      ", "
    )} WHERE id = $${paramIndex} RETURNING *`;
    const result = await query(sql, params);
    return result.rows[0] || null;
  }

  async delete(id: number): Promise<boolean> {
    const result = await query("DELETE FROM books WHERE id = $1", [id]);
    return (result.rowCount ?? 0) > 0;
  }

  async getGenres(): Promise<string[]> {
    const result = await query(
      "SELECT DISTINCT genre FROM books WHERE genre IS NOT NULL ORDER BY genre"
    );
    return result.rows.map((row) => row.genre);
  }
}
