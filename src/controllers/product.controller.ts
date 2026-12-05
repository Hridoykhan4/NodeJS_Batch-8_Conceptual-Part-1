import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../service/product.service";
import { sendResponse } from "../utils/sendResponse";
import type { IProduct } from "../types/product";
import { bodyParser } from "../utils/parsebody";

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
      // console.log(product);
      if (!product) {
        return sendResponse(res, false, 404, "Product not found");
      }
      sendResponse(res, true, 200, `Product retrieved `, products);
    } catch (err) {
      sendResponse(res, false, 500, "Internal server error");
    }
  } else if (method === "POST" && url === "/products") {
    const body = await bodyParser(req);

    const newProduct = {
      id: Date.now(),
      ...body,
    };

    const products = productService();
    products.push(newProduct);

    createProduct(products);
    sendResponse(
      res,
      true,
      201,
      `${newProduct?.name || "New Item"} added successfully`,
    );
  } else if (method === "PUT" && id !== null) {
    const products = productService();
    const body = await bodyParser(req);

    const index = products.findIndex((p: IProduct) => p.id === id);

    if (index < 0) {
      return sendResponse(res, false, 404, "Product not found");
    }

    products[index] = { id: products[index].id, ...body };

    createProduct(products);
    sendResponse(
      res,
      true,
      200,
      `${products[index].name} updated successfully`,
    );
  } else if (method === "DELETE" && id !== null) {
    const products = productService();
    const filtered = products.filter((p: IProduct) => p.id !== id);
    createProduct(filtered);
    sendResponse(res, true, 200, "Product deleted successfully");
  }
};

export default productController;
