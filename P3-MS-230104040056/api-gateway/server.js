// server.js (API Gateway FINAL fix GET /api/notifications)
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const http = require('http');
const axios = require('axios');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

app.use(cors());
app.use(express.json());

// ===== Logger =====
app.use((req, res, next) => {
  console.log(`[GW] ${req.method} ${req.url}`);
  next();
});

const keepAliveAgent = new http.Agent({ keepAlive: true });

// ===== Targets =====
const AUTH_URL    = process.env.AUTH_URL    || 'http://localhost:4001';
const PRODUCT_URL = process.env.PRODUCT_URL || 'http://localhost:5001';
const ORDER_URL   = process.env.ORDER_URL   || 'http://localhost:5003';
const NOTIF_URL   = process.env.NOTIF_URL   || 'http://localhost:5004';

const axiosAuth  = axios.create({ baseURL: AUTH_URL, timeout: 12000, httpAgent: keepAliveAgent, validateStatus: () => true });
const axiosProd  = axios.create({ baseURL: PRODUCT_URL, timeout: 15000, httpAgent: keepAliveAgent, validateStatus: () => true });
const axiosOrder = axios.create({ baseURL: ORDER_URL, timeout: 15000, httpAgent: keepAliveAgent, validateStatus: () => true });
const axiosNotif = axios.create({ baseURL: NOTIF_URL, timeout: 15000, httpAgent: keepAliveAgent, validateStatus: () => true });

// ===== Health check =====
app.get('/', (req, res) => res.send('API Gateway OK (MS1-MS7)'));

// ===== Auth endpoints =====
app.post('/auth/login', async (req, res) => {
  try {
    const r = await axiosAuth.post('/login', req.body, {headers: { 'Content-Type': 'application/json' } });
    return res.status(r.status).json(r.data);
  } catch (e) {
    const status = e.response?.status || 502;
    return res.status(status).json({ message: 'Login via gateway gagal', error: e.response?.data || e.message });
  }
});

app.get('/auth/verify', async (req, res) => {
  try {
    const auth = req.headers.authorization || '';
    const r = await axiosAuth.get('/verify', { headers: { Authorization: auth } });
    return res.status(r.status).json(r.data);
  } catch (e) {
    const status = e.response?.status || 502;
    return res.status(status).json({ message: 'Verify via gateway gagal', error: e.response?.data || e.message });
  }
});

// ===== Auth middleware (delegated/verify) =====
async function authVerify(req, res, next) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer')) {
    return res.status(401).json({ message: 'Authorization Bearer <token> wajib' });
  }
  try {
    const r = await axiosAuth.get('/verify', { headers: { Authorization: auth } });
    if (r.status >= 200 && r.status < 300) {
      const user = r.data?.user || r.data || {};
      req.user = user;
      if (user.id) req.headers['x-user-id'] = String(user.id);
      if (user.username) req.headers['x-user-username'] = String(user.username);
      if (user.role) req.headers['x-user-role'] = String(user.role);
      return next();
    }
    return res.status(401).json({ message: 'Token tidak valid', detail: r.data });
  } catch (e) {
    return res.status(401).json({ message: `Auth verify gagal`, error: e.message });
  }
}

// ===== Helper proxy options =====
function buildProxyOptions({ target, pathRewrite }) {
  return {
    target,
    changeOrigin: true,
    xfwd: true,
    agent: keepAliveAgent,
    pathRewrite,
    proxyTimeout: 10000,
    timeout: 12000,
    onProxyReq(proxyReq, req) {
      if (req.body && typeof req.body === 'object' && ['POST', 'PUT', 'PATCH'].includes(req.method)) {
        const body = JSON.stringify(req.body);
        proxyReq.setHeader('Content-Type', 'application/json');
        proxyReq.setHeader('Content-Length', Buffer.byteLength(body));
        proxyReq.write(body);
      }
    },
    onError(err, req, res) {
      console.error('[GW: proxy] ERROR', err.code || err.message);
      if (!res.headersSent) res.status(502).json({ message: 'Upstream error', error: err.code || err.message });
    },
  };
}

/* =============== PRODUCTS (MS5) =============== */
// POST via AXIOS
app.post('/api/products', authVerify, async (req, res) => {
  try {
    const r = await axiosProd.post('/products', req.body, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: req.headers.authorization || '',
      },
    });
    return res.status(r.status).json(r.data);
  } catch (e) {
    const status = e.response?.status || 502;
    return res.status(status).json({
      message: 'Create product via gateway gagal',
      error: e.response?.data || e.message,
      code: status,
    });
  }
});

// GET/PUT/DELETE via proxy
app.use(
  '/api/products',
  authVerify,
  createProxyMiddleware(buildProxyOptions({ target: PRODUCT_URL, pathRewrite: { '^/api': '' } }))
);

/* =============== ORDERS (MS6) =============== */
// POST via AXIOS
app.post('/api/orders', authVerify, async (req, res) => {
  try {
    const r = await axiosOrder.post('/orders', req.body, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: req.headers.authorization,
        'x-user-id': req.headers['x-user-id'] || '',
        'x-user-role': req.headers['x-user-role'] || '',
        'x-user-username': req.headers['x-user-username'] || '',
      },
    });
    return res.status(r.status).json(r.data);
  } catch (e) {
    const status = e.response?.status || 502;
    return res.status(status).json({
      message: 'Create order via gateway gagal',
      error: e.response?.data || e.message,
      code: status,
    });
  }
});

// GET/PUT/DELETE via proxy
app.use(
  '/api/orders',
  authVerify,
  createProxyMiddleware(buildProxyOptions({ target: ORDER_URL, pathRewrite: { '^/api': '' } }))
);

/* =============== NOTIFICATIONS (MS7) =============== */
// POST via AXIOS -> /notify
app.post('/api/notifications/notify', authVerify, async (req, res) => {
  try {
    const r = await axiosNotif.post('/notify', req.body, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: req.headers.authorization || '',
        'x-user-id': req.headers['x-user-id'] || '',
        'x-user-username': req.headers['x-user-username'] || '',
        'x-user-role': req.headers['x-user-role'] || '',
      },
    });
    return res.status(r.status).json(r.data);
  } catch (e) {
    const status = e.response?.status || 502;
    return res.status(status).json({
      message: 'Gateway Notification gagal',
      error: e.response?.data || e.message,
    });
  }
});

// *** FIX UTAMA ***
// 1) GET persis /api/notifications axios ke /notifications
app.get('/api/notifications', authVerify, async (req, res) => {
  try {
    const r = await axiosNotif.get('/notifications', {
      headers: {
        Authorization: req.headers.authorization || '',
        'x-user-id': req.headers['x-user-id'] || '',
        'x-user-username': req.headers['x-user-username'] || '',
        'x-user-role': req.headers['x-user-role'] || '',
      },
    });
    return res.status(r.status).json(r.data);
  } catch (e) {
    const status = e.response?.status || 502;
    return res.status(status).json({
      message: 'Gateway Notification (GET) gagal',
      error: e.response?.data || e.message,
    });
  }
});

// 2) Path lain /api/notifications/* -> proxy ke /notifications/*
app.use(
  '/api/notifications',
  authVerify,
  createProxyMiddleware({
    target: NOTIF_URL,
    changeOrigin: true,
    xfwd: true,
    pathRewrite: { '^/api/notifications': '/notifications' },
    onError(err, req, res) {
      console.error('[GW Notifications Proxy Error]', err);
      res.status(502).json({ message: 'Gateway Notification error', error: err.message });
    },
  })
);

// ===== Start =====
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🚀 API Gateway jalan di http://localhost:${PORT}`));
