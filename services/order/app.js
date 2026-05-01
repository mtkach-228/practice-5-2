const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

let orders = [];

app.post('/orders', async (req, res) => {
    const { productId, userId } = req.body;
    try {
        // Звертаємось до каталогу (синхронно через HTTP)
        const check = await axios.get(`http://catalog:3001/products/${productId}`);
        await axios.post(`http://catalog:3001/products/${productId}/reserve`);
        
        const order = { id: orders.length + 1, productId, userId, status: 'confirmed' };
        orders.push(order);
        res.status(201).json(order);
    } catch (e) {
        res.status(400).json({ error: 'Order failed: unavailable' });
    }
});

app.get('/health', (req, res) => res.status(200).json({ status: 'UP' }));
app.listen(3002, () => console.log('Order Service on 3002'));