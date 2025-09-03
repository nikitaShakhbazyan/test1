const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const allItems = require('./data');
const state = require('./state');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

app.get('/items', (req, res) => {
  const page = parseInt(req.query.page || 1, 10);
  const search = (req.query.search || '').toLowerCase();
  const PAGE_SIZE = 20;

  let items = allItems;

  if (state.sortOrder.length > 0) {
    const idSet = new Set(state.sortOrder);
    items = [...state.sortOrder.map(id => allItems[id - 1]), ...items.filter(i => !idSet.has(i.id))];
  }

  if (search) {
    items = items.filter(i => i.label.toLowerCase().includes(search));
  }

  const paginated = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  res.json({ items: paginated });
});

app.post('/select', (req, res) => {
  const { id, selected } = req.body;

  if (selected) {
    state.selected.add(id);
  } else {
    state.selected.delete(id);
  }

  res.json({ success: true, selected: Array.from(state.selected) });
});

app.get('/selected', (req, res) => {
  res.json({ selected: Array.from(state.selected) });
});

app.post('/sort', (req, res) => {
  const { ids } = req.body;
  state.sortOrder = ids;
  res.json({ success: true });
});

app.get('/sort', (req, res) => {
  res.json({ sortOrder: state.sortOrder });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
