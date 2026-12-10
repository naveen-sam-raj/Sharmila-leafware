import express from 'express';

const router = express.Router();

// In-memory cart store keyed by sessionId (works with or without MongoDB)
const carts = new Map();

function getSessionCart(req) {
  const sessionId = req.headers['x-session-id'] || req.query.sessionId || 'default';
  if (!carts.has(sessionId)) {
    carts.set(sessionId, []);
  }
  return { sessionId, items: carts.get(sessionId) };
}

// GET /api/cart
router.get('/', (req, res) => {
  const { items } = getSessionCart(req);
  res.json({ items });
});

// POST /api/cart - Add item or increment quantity
router.post('/', (req, res) => {
  const { sessionId, items } = getSessionCart(req);
  const { productId, name, price, image, quantity = 1 } = req.body;

  if (!productId || !name) {
    return res.status(400).json({ message: 'productId and name are required' });
  }

  const existing = items.find((item) => item.productId === productId);
  if (existing) {
    existing.quantity += Number(quantity) || 1;
  } else {
    items.push({
      productId,
      name,
      price: Number(price) || 0,
      image: image || '',
      quantity: Number(quantity) || 1,
    });
  }

  carts.set(sessionId, items);
  res.status(201).json({ items });
});

// PUT /api/cart/:productId - Update quantity
router.put('/:productId', (req, res) => {
  const { sessionId, items } = getSessionCart(req);
  const { productId } = req.params;
  const { quantity } = req.body;

  const index = items.findIndex((item) => item.productId === productId);
  if (index === -1) {
    return res.status(404).json({ message: 'Item not found in cart' });
  }

  if (Number(quantity) <= 0) {
    items.splice(index, 1);
  } else {
    items[index].quantity = Number(quantity);
  }

  carts.set(sessionId, items);
  res.json({ items });
});

// DELETE /api/cart/:productId - Remove item
router.delete('/:productId', (req, res) => {
  const { sessionId, items } = getSessionCart(req);
  const { productId } = req.params;
  const filtered = items.filter((item) => item.productId !== productId);
  carts.set(sessionId, filtered);
  res.json({ items: filtered });
});

// DELETE /api/cart - Clear cart
router.delete('/', (req, res) => {
  const { sessionId } = getSessionCart(req);
  carts.set(sessionId, []);
  res.json({ items: [] });
});

export default router;
