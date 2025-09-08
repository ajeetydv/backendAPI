const express = require("express");

const router = express.Router();


const productinfo = require("../controllers/productController");

router.route("/products").get(productinfo.productinfo);

router.route("/products/:id").get(productinfo.getProductById);

router.route("/products").post(productinfo.addProductForm);

router.route("/products/delete/:id").delete(productinfo.deleteUserById);

 router.route("/products/update/:id").patch(productinfo.updateUserById);


module.exports = router;