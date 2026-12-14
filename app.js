const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send(`
    <html>
      <head><title>Hola Mundo</title></head>
      <body style="font-family: Arial; text-align: center; margin-top: 100px;">
        <h1>¡Hola Mundo! 🚀</h1>
        <p>Práctica Final DevOps CI/CD - ITLA | Desplegado con GitHub Actions ✅</p>
      </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = app;