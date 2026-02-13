const express = require('express');
const app = express();
const path = require('path');
const port = 3000;

// Tell Express to serve the index.html file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`App is running at http://localhost:${port}`);
});