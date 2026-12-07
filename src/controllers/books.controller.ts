import type { IncomingMessage, ServerResponse } from "http";
import { bookService, createBook } from "../service/books.service";
import { sendResponse } from "../utils/sendResponse";
import type { TBooks } from "../types/books";
import { bodyParser } from "../utils/parsebody";

const bookController = async (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;

  const urlParams = url?.split("/");
  const id = urlParams && urlParams[1] ? Number(urlParams[2]) : null;

  if (url === "/books" && method === "GET") {
    const books = bookService();
    sendResponse(res, true, 200, "Books retrieved", books);
  } else if (method === "GET" && id !== null) {
    const books = bookService();
    const book = books.find((b: TBooks) => b.id === id);
    if (!book) {
      return sendResponse(res, false, 404, "Book not found");
    }
    sendResponse(res, true, 200, "Book retrieved", book);
  } else if (method === "POST" && url === "/books") {
    const body = await bodyParser(req);

    const newBook = {
      id: Date.now(),
      ...body,
    };

    const books = await bookService();
    books.push(newBook);
    createBook(books);
    sendResponse(res, true, 201, "Book inserted");
  } else if (method === "PATCH" && id !== null) {
    const books = bookService();
    const body = (await bodyParser(req)) as Partial<TBooks>;

    const index = books.findIndex((book: TBooks) => book.id === id);

    const existing = books[index]

    if (index < 0 || !existing) {
      return sendResponse(res, false, 404, "Book not found");
    }

    const patchedBook = {
        id: books[index].id,
        title: body.title ?? existing?.title,
        author: body.author ?? existing.author,
        price: Number(body.price) ?? existing.price
    }

    books[index]  = patchedBook;

    createBook(books);

    sendResponse(
      res,
      true,
      200,
      `${patchedBook.title} updated successfully`,
    );
  }
  else if(method === 'DELETE' && id!==null){
    const books = bookService();
    const index = books.findIndex((b : TBooks) => b.id === id);
    if (index < 0) {
      sendResponse(res, false, 404, "Product not found");
    }

    books.splice(index, 1);
    createBook(books);
    sendResponse(res, true, 200, "Product deleted Successfully");
  }
};

export default bookController;
