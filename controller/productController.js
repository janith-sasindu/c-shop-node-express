import product from "../models/product.js";

export function createProduct(req, res) {
  if (!isAdmin(req)) {
    res.status(403).json({
      message: "forbidden",
    });
    return;
  }

  const product = new product(req.body);

  product.save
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

    if(isAdmin(req)){
        product.find() // here we are finding all the products because admin can see all the products even the products which are not available for customer to buy
    }
    else{
        product.find(isAvailable = true) // here we are finding the products which are available for customer to buy
    }
}