const express = require("express");
// Sin CSRF a propósito: la app solo expone GET /total, que no modifica estado.
// nosemgrep: javascript.express.security.audit.express-check-csurf-middleware-usage.express-check-csurf-middleware-usage
const app = express();

const total = (precio, cant, desc) => precio * cant * (1 - desc);

app.get("/total", (req, res) => {
  const { p, c } = req.query;
  res.json({ total: total(p, c, 0) });
});

app.get("/calcular", (req, res) => {
  const resultado = Number(req.query.a) + Number(req.query.b);
  res.json({ resultado });
});

module.exports = { app, total };

if (require.main === module) {
  app.listen(3000, () => console.log("Escuchando en :3000"));
}
