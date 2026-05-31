const productModel = require('../models/productModel');
//GET products API - /api/v1/products
exports.getproducts = async (req, res, next) => {
    const products = await productModel.find({});

    res.json({
        success: true,
        message: 'Get Products Working!',
        data: products
    });
};
//GETSingle  products API - /api/v1/product/:id
exports.getSingleproduct = async (req, res, next) => {
try{
const product = await productModel.findById(req.params.id);
 res.json({
        success: true,
        message: 'Get Single Product Working!',
        product
    });
}catch(error){
 res. status(404).json({
        success: false,
        message: "oops sorry for  unable to access this id" ,
        
    });
}

   
   
};