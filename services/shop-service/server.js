require('dotenv').config();
const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { jwtVerify } = require('jose');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();
const prisma = new PrismaClient();
const secret = new TextEncoder().encode(process.env.JWT_SECRET);

app.use(cors({ origin: process.env.FRONTEND_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());

const isAuth = async (req, res, next) => {
  try {
    const { payload } = await jwtVerify(req.cookies.lr_token, secret);
    req.user = payload;
    next();
  } catch { res.status(401).json({ error: "Unauthorized" }); }
};

app.get('/api/shop/cart', isAuth, async (req, res) => {
  const cart = await prisma.cart.findUnique({
    where: { userId: req.user.sub },
    include: { items: { include: { product: true } } }
  });
  res.json({ items: cart?.items || [] });
});

app.post('/api/shop/cart/add', isAuth, async (req, res) => {
  const { productId, qty } = req.body;
  const cart = await prisma.cart.findUnique({ where: { userId: req.user.sub } });
  await prisma.cartItem.upsert({
    where: { cartId_productId: { cartId: cart.id, productId } },
    update: { qty: { increment: qty } },
    create: { cartId: cart.id, productId, qty }
  });
  res.json({ ok: true });
});


app.post('/api/shop/checkout', isAuth, async (req, res) => {
  const { shippingAddress, appliedCode, discountCents } = req.body;

  try {
    // 1. Get the current cart
    const cart = await prisma.cart.findUnique({
      where: { userId: req.user.sub },
      include: { items: { include: { product: true } } }
    });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    // 2. Calculate Total
    const totalCents = cart.items.reduce((acc, item) => {
      return acc + (item.product.priceCents * item.qty);
    }, 0) - (discountCents || 0);

    // 3. Create the Order and OrderItems (Transaction)
    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          userId: req.user.sub,
          totalCents: Math.max(0, totalCents),
          shippingAddress,
          appliedCode,
          appliedDiscountCents: discountCents || 0,
          status: 'pending',
          items: {
            create: cart.items.map(item => ({
              productId: item.productId,
              name: item.product.name,
              qty: item.qty,
              priceCents: item.product.priceCents,
              subtotalCents: item.product.priceCents * item.qty
            }))
          }
        }
      });

      // 4. Clear the Cart
      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

      return newOrder;
    });

    res.json({ success: true, orderId: order.id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Checkout failed" });
  }
});

app.get('/api/shop/orders', isAuth, async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user.sub },
    include: { items: true },
    orderBy: { createdAt: 'desc' }
  });
  res.json({ orders });
});


app.listen(4002, () => console.log("Shop Service: 4002"));