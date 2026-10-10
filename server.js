import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve all static files from root
app.use(express.static(__dirname));

// API routes for products
app.get('/api/products', (req, res) => {
  const filePath = path.join(__dirname, 'product.json');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to read products' });
    }
    try {
      res.json(JSON.parse(data));
    } catch (e) {
      res.status(500).json({ error: 'Invalid product data' });
    }
  });
});

// Order placement endpoint
app.post('/api/orders', (req, res) => {
  const order = req.body;
  console.log('Order received:', order);
  res.json({ success: true, message: 'Order placed successfully!', orderId: 'PP-' + Date.now() });
});

// Feedback endpoint
app.post('/api/feedback', (req, res) => {
  const feedback = req.body;
  console.log('Feedback received:', feedback);
  res.json({ success: true, message: 'Thank you for your feedback!' });
});

// Contact message endpoint
app.post('/api/contact', (req, res) => {
  const message = req.body;
  console.log('Contact message received:', message);
  res.json({ success: true, message: 'Thank you for reaching out! We will get back to you shortly.' });
});

// Fallback to index.html for root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Plant Palace server is running at http://0.0.0.0:${PORT}`);
});
