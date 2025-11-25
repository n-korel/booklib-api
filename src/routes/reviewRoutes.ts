import { Router, Request, Response } from "express";
import { ReviewRepository } from "../repositories/reviewRepository";
import { BookRepository } from "../repositories/bookRepository";

const router = Router();
const reviewRepo = new ReviewRepository();
const bookRepo = new BookRepository();

// POST /api/reviews - создание отзыва
router.post("/", async (req: Request, res: Response) => {
  try {
    const { book_id, reviewer_name, rating, comment } = req.body;

    if (!book_id || !reviewer_name || !rating) {
      return res
        .status(400)
        .json({ error: "book_id, reviewer_name и rating обязательны" });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: "Rating должен быть от 1 до 5" });
    }

    const book = await bookRepo.findById(book_id);
    if (!book) {
      return res.status(404).json({ error: "Книга не найдена" });
    }

    const review = await reviewRepo.create({
      book_id,
      reviewer_name,
      rating,
      comment,
    });

    res.status(201).json(review);
  } catch (error) {
    console.error("Error creating review:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/reviews/book/:bookId - получение отзывов для книги
router.get("/book/:bookId", async (req: Request, res: Response) => {
  try {
    const bookId = parseInt(req.params.bookId);
    const reviews = await reviewRepo.findByBookId(bookId);
    const avgRating = await reviewRepo.getAverageRating(bookId);

    res.json({
      reviews,
      average_rating: avgRating,
      total_reviews: reviews.length,
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE /api/reviews/:id - удаление отзыва
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = await reviewRepo.delete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Отзыв не найден" });
    }

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
