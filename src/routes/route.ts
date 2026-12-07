import type { IncomingMessage, ServerResponse } from "http";
import { sendResponse } from "../utils/sendResponse";
import productController from "../controllers/product.controller";
import bookController from "../controllers/books.controller";

const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
    const url = req.url;
    const method = req.method;

    if(url === '/' && method === 'GET') {
        // console.log('This is root route');
        sendResponse(res, true, 200, 'This is root route baby')
    }
    else if(url?.startsWith('/products')){
            productController(req, res)
    }
    else if (url?.startsWith("/books")) {
            bookController(req, res)
      } else {
        sendResponse(res, true, 404, "This route is not defined");
      }
}


export default routeHandler 