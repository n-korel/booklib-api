import { query } from "../database/db";
import { Review, CreateReviewDTO } from "../types/review";

export class ReviewRepository {
  async create(review: CreateReviewDTO): Promise<Review> {
    const sql = `
      INSERT INTO reviews (book_id, reviewer_name, rating, comment)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const result = await query(sql, [
      review.book_id,
      review.reviewer_name,
      review.rating,
      review.comment,
    ]);
    return result.rows[0];
  }

  async findByBookId(bookId: number): Promise<Review[]> {
    const result = await query(
      "SELECT * FROM reviews WHERE book_id = $1 ORDER BY created_at DESC",
      [bookId]
    );
    return result.rows;
  }

  async findById(id: number): Promise<Review | null> {
    const result = await query("SELECT * FROM reviews WHERE id = $1", [id]);
    return result.rows[0] || null;
  }

  async getAverageRating(bookId: number): Promise<number> {
    const result = await query(
      "SELECT AVG(rating) as avg_rating FROM reviews WHERE book_id = $1",
      [bookId]
    );
    return parseFloat(result.rows[0]?.avg_rating || "0");
  }

  async delete(id: number): Promise<boolean> {
    const result = await query("DELETE FROM reviews WHERE id = $1", [id]);
    return (result.rowCount ?? 0) > 0;
  }
}
