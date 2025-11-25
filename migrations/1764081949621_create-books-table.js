/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createTable("books", {
    id: {
      type: "serial",
      primaryKey: true,
    },
    title: {
      type: "varchar(255)",
      notNull: true,
    },
    author: {
      type: "varchar(255)",
      notNull: true,
    },
    isbn: {
      type: "varchar(13)",
      notNull: true,
      unique: true,
    },
    genre: {
      type: "varchar(100)",
    },
    publication_year: {
      type: "integer",
    },
    created_at: {
      type: "timestamp",
      notNull: true,
      default: pgm.func("CURRENT_TIMESTAMP"),
    },
  });

  // Создание индексов для оптимизации поиска
  pgm.createIndex("books", "author", { name: "idx_books_author" });
  pgm.createIndex("books", "genre", { name: "idx_books_genre" });
  pgm.createIndex("books", "publication_year", { name: "idx_books_year" });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable("books");
};
