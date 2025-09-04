const express = require('express');
const router = express.Router();

/** 心跳 + 示例接口 */
router.get('/', (req, res) => {
  res.type('text').send('OK');
});

router.get('/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

router.get('/ping', (req, res) => {
  res.json({ pong: true, time: new Date().toISOString() });
});

router.post('/echo', (req, res) => {
  res.json({ youSent: req.body });
});

module.exports = router;
