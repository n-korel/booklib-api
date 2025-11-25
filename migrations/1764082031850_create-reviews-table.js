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
  pgm.createTable("reviews", {
    id: {
      type: "serial",
      primaryKey: true,
    },
    book_id: {
      type: "integer",
      notNull: true,
      references: "books(id)",
      onDelete: "CASCADE",
    },
    reviewer_name: {
      type: "varchar(100)",
      notNull: true,
    },
    rating: {
      type: "integer",
      notNull: true,
      check: "rating >= 1 AND rating <= 5",
    },
    comment: {
      type: "text",
    },
    created_at: {
      type: "timestamp",
      notNull: true,
      default: pgm.func("CURRENT_TIMESTAMP"),
    },
  });

  // Создание индексов
  pgm.createIndex("reviews", "book_id", { name: "idx_reviews_book_id" });
  pgm.createIndex("reviews", "rating", { name: "idx_reviews_rating" });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable("reviews");
};
