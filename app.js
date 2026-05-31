const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const connectDatabase = require ('./config/connectdatabase')
dotenv.config({ path: path.join(__dirname, 'config', 'config.env') });

console.log(process.env.PORT);
console.log(process.env.NODE_ENV);

const products = require('./Routes/product');
const orders = require('./Routes/order');
 connectDatabase();
 app.use(express.json())
app.use('/api/v1', products);
app.use('/api/v1', orders);

app.get('/', (req, res) => {
   res.send('API Working');
});

app.listen(process.env.PORT, () => {
    console.log(`Server Listening on port ${process.env.PORT} in ${process.env.NODE_ENV}`);
});