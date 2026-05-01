const express = require('express');
const app = express();
app.use(express.json());

let products = [
    { id: 1, name: 'Laptop', price: 1000, stock: 5 },
    { id: 2, name: 'Mouse', price: 20, stock: 10 }
];

app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    product ? res.json(product) : res.status(404).json({ error: 'Not found' });
});

app.post('/products/:id/reserve', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (product && product.stock > 0) {
        product.stock--;
        return res.json({ success: true, stock: product.stock });
    }
    res.status(400).json({ error: 'Out of stock' });
});

app.get('/health', (req, res) => res.status(200).json({ status: 'UP' }));
app.listen(3001, () => console.log('Catalog Service on 3001'));