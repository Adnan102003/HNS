const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend server is running!' });
});

const { processMessage } = require('./data/chatbotData');

app.post('/api/chatbot', (req, res) => {
  const { message } = req.body;
  
  const reply = processMessage(message);
  console.log(`Chatbot request: "${message}" -> Response: "${reply}"`);
  res.json({ response: reply });
});

app.listen(process.env.PORT || 5000, () =>
  console.log(`Server running on port ${process.env.PORT || 5000}`)
);
