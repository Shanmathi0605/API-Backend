const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    name:String,
    price:String,
    discription:String,
    ratings:String,
    images:[
        {
            image:String
        }
    ],
    category:String,
    seller:String,
    stock:String,
    numberofreviews:String,
    createdAt:Date
})
const productModel = mongoose.model('product',productSchema);
module.exports = productModel;