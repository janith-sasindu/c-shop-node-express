import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllproducts,
  getProuductById,
  updateProduct,
} from "../controller/productController.js";

const productRouter = express.Router();

productRouter.get("/", getAllproducts);

productRouter.get("/:productId", getProuductById)

productRouter.post("/", createProduct);

productRouter.delete("/:productId", deleteProduct);

productRouter.put("/:productId", updateProduct);

export default productRouter;
