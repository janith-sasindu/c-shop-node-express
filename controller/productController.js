import product from "../models/product.js";

export function createProduct(req, res) {
    if(req.user == null){
        res.status(401).json({
            message : "unauthorized user"
        })
        return
    }

    if(req.user.role != "admin"){
        res.status(403).json({
            message : "only admin can create product"
        })
        return
    }

    const product = new product(req.body);

    

}