require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

app.post('/api/gemini', async (req, res) => {
  const { contents, system_instruction } = req.body;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ system_instruction, contents })
      }
    );

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Chyba na serveru' });
  }
});

module.exports = app;  // Důležité pro Vercel!
