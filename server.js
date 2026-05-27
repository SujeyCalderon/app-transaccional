require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./database');

const authRoutes = require('./routes/auth');
const pastelesRoutes = require('./routes/pasteles');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/pasteles', pastelesRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'API Pastelería duBlé funcionando correctamente 🧁' });
});

// Conectar a la base de datos e iniciar servidor
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
});
