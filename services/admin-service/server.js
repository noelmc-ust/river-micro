require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const app = express();
const prisma = new PrismaClient();

app.use(require('cors')({ origin: process.env.FRONTEND_ORIGIN, credentials: true }));
app.use(express.json());

// Public Route
app.get('/api/admin/products', async (req, res) => {
  const products = await prisma.product.findMany({ where: { active: true } });
  res.json({ products });
});

// Admin Route (Protected by Logic or Header in production)
app.post('/api/admin/products', async (req, res) => {
  const product = await prisma.product.create({ data: req.body });
  res.json(product);
});

app.post('/api/admin/discounts', async (req, res) => {
  const { code, type, value } = req.body;
  const newCode = await prisma.discountCode.create({ data: { code, type, value } });
  res.json(newCode);
});


app.get('/api/admin/discounts/validate', async (req, res) => {
  const { code } = req.query;
  const discount = await prisma.discountCode.findUnique({
    where: { code: code.toUpperCase(), active: true }
  });
  if (!discount) return res.status(404).json({ error: "Invalid Code" });
  res.json(discount);
});


app.listen(4003, () => console.log("Admin Service: 4003"));