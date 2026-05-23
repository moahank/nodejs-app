const express = require('express');
const app = express();

const watches = [
  { id: 1, brand: "Rolex", price: 500000 },
  { id: 2, brand: "Casio", price: 5000 },
  { id: 3, brand: "Fossil", price: 12000 }
];

app.get('/', (req, res) => {
  let html = '<h1>Watch Store</h1><ul>';

  watches.forEach(w => {
    html += `<li>${w.brand} - ₹${w.price}</li>`;
  });

  html += '</ul>';
  res.send(html);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});