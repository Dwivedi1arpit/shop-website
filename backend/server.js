const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let products = [
  { id: 1, name: "Demo Product", price: 100, description: "Test product" },
];

app.get('/products', (req, res) => res.json(products));

app.post('/products', (req, res) => {
  const { name, price, description } = req.body;
  if (!name || !price) return res.status(400).json({ message: "Name & price required" });
  const newProduct = { id: products.length + 1, name, price, description };
  products.push(newProduct);
  res.json({ message: "Product added", product: newProduct });
});

app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  products = products.filter(p => p.id !== id);
  res.json({ message: "Product deleted" });
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
