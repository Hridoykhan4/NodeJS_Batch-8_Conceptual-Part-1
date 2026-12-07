import fs from "node:fs";
import path from "node:path";
import type { TBooks } from "../types/books";

const book_DB_Path = path.join(process.cwd(), "./src/database/books.json");

export const bookService = () => {
  const result = fs.readFileSync(book_DB_Path, "utf-8");
  return JSON.parse(result);
};

export const createBook = (payload: TBooks) => {
  fs.writeFileSync(book_DB_Path, JSON.stringify(payload));
};
