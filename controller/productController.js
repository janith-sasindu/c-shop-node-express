import product from "../models/product.js";

import { isAdmin } from "./userController.js";

export function createProduct(req, res) {
  if (!isAdmin(req)) {
    res.status(403).json({
      message: "forbidden",
    });
    return;
  }

  const newproduct = new product(req.body);

  newproduct
    .save()
    .then(() => {
      res.json({
        message: "product created successfully",
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "error creating product",
        error: error.message,
      });
    });
}

export function getAllproducts(req, res) {
  if (isAdmin(req)) {
    product.find().then(
      // here we are finding all the products because admin can see all the products even the products which are not available for customer to buy
      (products) => {
        res.json(products);
      },
    );
  } else {
    product
      .find((isAvailable = true))
      .then((products) => {
        res.json(products);
      })
      .catch((error) => {
        res.status(500).json({
          message: "error fetching products",
          error: error.message,
        });
      });
  }
}

export function deleteProduct(req, res) {
  if (!isAdmin(req)) {
    res.status(403).json({
      message: "only admin can delete product",
    });
    return;
  }

  const productId = req.params.productId;

  product.deleteOne({ productId: productId }).then(() => {
    res.json({
      message: "product delete succsesfully",
    });
  });
}

export function updateProduct(req, res) {
  if (!isAdmin(req)) {
    res.status(403).json({
      message: "only admin can update product",
    });
    return;
  }

  const productId = req.params.productId;

  product.updateOne({ productId: productId }, req.body).then(() => {
    res.json({
      message: "product update succesfully",
    });
  });
}

export function getProuductById(req, res) {
  const productId = req.params.productId;

  product.findOne({ productId: productId }).then((product) => {
    if (product == null) {
      res.status(404).json({
        message: "product not found",
      });
    }

    else {
        res.json(product)
        }
    }).catch(
        (error)=>{
            res.status(500).json({
                message : "Error fetching product",
                error : error.message
            })
        }
    )
}
