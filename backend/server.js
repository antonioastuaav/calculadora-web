const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.post('/calcular', (req, res) => {
  const { expresion } = req.body;
  try {
    if (!/^[0-9+\-*/%.() ]+$/.test(expresion)) {
      return res.json({ error: "Expresión inválida" });
    }
    const resultado = eval(expresion);
    res.json({ resultado });
  } catch (e) {
    res.json({ error: "Error en la operación" });
  }
});

app.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000'));
