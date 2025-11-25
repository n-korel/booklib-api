import { Router, Request, Response } from "express";
import { BookRepository } from "../repositories/bookRepository";

const router = Router();
const bookRepo = new BookRepository();

// POST /api/books - создание книги
router.post("/", async (req: Request, res: Response) => {
  try {
    const { title, author, isbn, genre, publication_year } = req.body;

    if (!title || !author || !isbn) {
      return res
        .status(400)
        .json({ error: "Title, author и ISBN обязательны" });
    }

    const existing = await bookRepo.findByIsbn(isbn);
    if (existing) {
      return res
        .status(409)
        .json({ error: "Книга с таким ISBN уже существует" });
    }

    const book = await bookRepo.create({
      title,
      author,
      isbn,
      genre,
      publication_year,
    });

    res.status(201).json(book);
  } catch (error) {
    console.error("Error creating book:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/books - получение всех книг с фильтрами и сортировкой
router.get("/", async (req: Request, res: Response) => {
  try {
    const { author, genre, year, search, sortBy, order, limit, offset } =
      req.query;

    const filters = {
      author: author as string,
      genre: genre as string,
      year: year ? parseInt(year as string) : undefined,
      search: search as string,
    };

    const sortOptions = {
      sortBy: sortBy as "title" | "author" | "publication_year" | "created_at",
      order: order as "ASC" | "DESC",
    };

    const books = await bookRepo.findAll(
      filters,
      sortOptions,
      limit ? parseInt(limit as string) : 50,
      offset ? parseInt(offset as string) : 0
    );

    res.json(books);
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/books/genres - получение всех жанров
router.get("/genres", async (req: Request, res: Response) => {
  try {
    const genres = await bookRepo.getGenres();
    res.json(genres);
  } catch (error) {
    console.error("Error fetching genres:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /api/books/:id - получение книги по ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const book = await bookRepo.findById(id);

    if (!book) {
      return res.status(404).json({ error: "Книга не найдена" });
    }

    res.json(book);
  } catch (error) {
    console.error("Error fetching book:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// PUT /api/books/:id - обновление книги
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const updates = req.body;

    const book = await bookRepo.update(id, updates);

    if (!book) {
      return res.status(404).json({ error: "Книга не найдена" });
    }

    res.json(book);
  } catch (error) {
    console.error("Error updating book:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE /api/books/:id - удаление книги
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = await bookRepo.delete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Книга не найдена" });
    }

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting book:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
