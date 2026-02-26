require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const { SignJWT, jwtVerify } = require('jose');

const app = express();
const prisma = new PrismaClient();
const secret = new TextEncoder().encode(process.env.JWT_SECRET);

app.use(cors({ origin: process.env.FRONTEND_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, passwordHash, cart: { create: {} } },
      select: { id: true, name: true, email: true, isAdmin: true }
    });
    const token = await new SignJWT({ sub: user.id, isAdmin: user.isAdmin })
      .setProtectedHeader({ alg: 'HS256' }).setExpirationTime('24h').sign(secret);
    res.cookie('lr_token', token, { httpOnly: true, secure: false, sameSite: 'lax', path: '/' });
    res.json({ user });
  } catch (err) { res.status(400).json({ error: "Email already exists" }); }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) return res.status(401).json({ error: "Invalid credentials" });
  const token = await new SignJWT({ sub: user.id, isAdmin: user.isAdmin })
    .setProtectedHeader({ alg: 'HS256' }).setExpirationTime('24h').sign(secret);
  res.cookie('lr_token', token, { httpOnly: true, secure: false, sameSite: 'lax', path: '/' });
  res.json({ user: { id: user.id, name: user.name, email: user.email, isAdmin: user.isAdmin } });
});

app.get('/api/auth/me', async (req, res) => {
  try {
    const token = req.cookies.lr_token;
    const { payload } = await jwtVerify(token, secret);
    const user = await prisma.user.findUnique({ where: { id: payload.sub }, select: { id: true, name: true, email: true, isAdmin: true } });
    res.json({ user });
  } catch { res.status(401).json({ user: null }); }
});

app.listen(4001, () => console.log("Auth Service: 4001"));