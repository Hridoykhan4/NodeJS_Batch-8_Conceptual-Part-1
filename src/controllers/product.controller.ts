import type { IncomingMessage, ServerResponse } from "http";
import { productService } from "../service/product.service";
import { sendResponse } from "../utils/sendResponse";
import type { IProduct } from "../types/product";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;

  const urlParams = url?.split("/");
  const id = urlParams && urlParams[1] ? Number(urlParams[2]) : null;

  if (url === "/products" && method === "GET") {
    try {
      const products = productService();
      sendResponse(
        res,
        true,
        200,
        "Products retrieved successfully !!",
        products,
      );
    } catch (err) {
      sendResponse(res, false, 500, "Internal Server Error");
    }
  } else if (method === "GET" && id !== null) {
    try {
      const products = productService();
      const product = products.find((p: IProduct) => p.id === id);
      console.log(product);
      if (!product) {
        return sendResponse(res, false, 404, "Product not found");
      }
      sendResponse(res, true, 200, `Product retrieved `, products);
    } catch (err) {
      sendResponse(res, false, 500, "Internal server error");
    }
  } else if (method === "POST" && url === "/products") {
    console.log("Hi");
  }
};

export default productController;
