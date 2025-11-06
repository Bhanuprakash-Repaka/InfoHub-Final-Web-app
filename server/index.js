const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());

// Route for testing server
app.get("/", (req, res) => {
  res.send("InfoHub backend is running successfully!");
});

// Quote route
app.get("/quote", (req, res) => {
  const quotes = [
    "Believe you can and you're halfway there.",
    "Dream big. Work hard. Stay humble.",
    "Success is not final; failure is not fatal.",
    "Push yourself because no one else will do it for you."
  ];
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  res.json({ quote: randomQuote });
});

// Currency route
app.get("/currency", (req, res) => {
  const { amount } = req.query;

  if (!amount || isNaN(amount)) {
    return res.status(400).json({ error: "Invalid amount. Please enter a number." });
  }

  const rates = { USD: 0.012, EUR: 0.011 };
  const usd = amount * rates.USD;
  const eur = amount * rates.EUR;

  res.json({ usd, eur });
});

// Weather route
app.get("/weather", (req, res) => {
  const weather = {
    city: "Hyderabad",
    temperature: "30°C",
    condition: "Sunny"
  };
  res.json(weather);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});