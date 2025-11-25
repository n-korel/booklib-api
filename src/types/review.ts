export interface Review {
  id: number;
  book_id: number;
  reviewer_name: string;
  rating: number;
  comment?: string;
  created_at: Date;
}

export interface CreateReviewDTO {
  book_id: number;
  reviewer_name: string;
  rating: number;
  comment?: string;
}
