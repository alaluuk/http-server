const express = require('express');
const app = express();

app.use(express.json());

app.post('/sum', (req, res) => {
  const { a, b } = req.body;

  if (!Number.isInteger(a) || !Number.isInteger(b)) {
    return res.status(400).json({ error: 'Anna kokonaisluvut kentissä "a" ja "b"' });
  }

  res.json({ summa: a + b });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000/sum'));
