const express = require('express');
const fetch = require('node-fetch');
const app = express();
const PORT = 4000;

// Configuracion del motor de plantillas EJS
app.set('view engine', 'ejs');
app.set('views', './views');

// Ruta principal para listar productos
app.get('/products', async (req, res) => {
  try {
    // 1. Consumo de la API del backend (Puerto 3000)
    const response = await fetch('http://localhost:3000/api/products');
    const productos = await response.json();

    // 2. Renderizado de los datos dinámicamente en EJS 😉
    res.render('productList', { items: productos });
  } catch (error) {
    console.error('Error al conectar con el backend:', error);
    res.status(500).send('Error al cargar los productos');
  }
});

app.listen(PORT, () => {
  console.log(`🌐 Frontend corriendo en http://localhost:${PORT}/products`);
});