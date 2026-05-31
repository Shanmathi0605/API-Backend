const express = require('express');

const {
    createOrder,
    getOrders
} = require('../controllers/ordercontroller');

const router = express.Router();


router.get('/orders', getOrders);


router.post('/order', createOrder);

module.exports = router;