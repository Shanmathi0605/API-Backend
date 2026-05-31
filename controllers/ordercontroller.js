const orderModel = require('../models/orderModels');
const productModel = require('../models/productModel');


// Create Order - /api/v1/order
exports.createOrder = async (req, res, next) => {
    try {
        const cartItems = req.body;

        const amount = Number(
            cartItems
                .reduce(
                    (acc, item) => acc + item.product.price * item.qty,
                    0
                )
                .toFixed(2)
        );

        const status = 'pending';

        const order = await orderModel.create({
            cartItems,
            amount,
            status
        });

        console.log(amount, 'AMOUNT');
cartItems.forEach(async (item)=>{
   const product = await productModel.findById(item.product._id);
   product.stock = product.stock-item.qty;
   await product.save();

})
        res.status(201).json({
            success: true,
            order
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.getOrders = async (req, res, next) => {
    const orders = await orderModel.find();

    res.json({
        success: true,
        orders
    });
};