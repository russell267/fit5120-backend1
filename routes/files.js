const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const baseDir = path.join(__dirname, '..', 'data');

/** GET /files/list?dir=subfolder */
router.get('/list', (req, res, next) => {
  const dir = req.query.dir || '.';
  const target = path.join(baseDir, dir);

  fs.readdir(target, { withFileTypes: true }, (err, entries) => {
    if (err) return next(err);
    const result = entries.map(e => ({
      name: e.name,
      type: e.isDirectory() ? 'dir' : 'file'
    }));
    res.json({ dir, items: result });
  });
});

module.exports = router;
