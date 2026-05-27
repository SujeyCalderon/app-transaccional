const express = require('express');
const Pastel = require('../models/Pastel');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// GET /api/pasteles - Obtener todos los pasteles
router.get('/', authMiddleware, async (req, res) => {
  try {
    const pasteles = await Pastel.find().sort({ createdAt: -1 });
    res.status(200).json(pasteles);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener pasteles.', error: error.message });
  }
});

// GET /api/pasteles/:id - Obtener un pastel por ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const pastel = await Pastel.findById(req.params.id);
    if (!pastel) {
      return res.status(404).json({ message: 'Pastel no encontrado.' });
    }
    res.status(200).json(pastel);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener el pastel.', error: error.message });
  }
});

// POST /api/pasteles - Crear un nuevo pastel
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { nombre, descripcion, precio, categoria, imagen } = req.body;

    const pastel = new Pastel({
      nombre,
      descripcion,
      precio,
      categoria,
      imagen,
    });
    await pastel.save();

    res.status(201).json({
      message: 'Pastel creado exitosamente.',
      pastel,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear el pastel.', error: error.message });
  }
});

// PUT /api/pasteles/:id - Actualizar un pastel
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { nombre, descripcion, precio, categoria, imagen } = req.body;

    const pastel = await Pastel.findByIdAndUpdate(
      req.params.id,
      { nombre, descripcion, precio, categoria, imagen },
      { new: true, runValidators: true }
    );

    if (!pastel) {
      return res.status(404).json({ message: 'Pastel no encontrado.' });
    }

    res.status(200).json({
      message: 'Pastel actualizado exitosamente.',
      pastel,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el pastel.', error: error.message });
  }
});

// DELETE /api/pasteles/:id - Eliminar un pastel
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const pastel = await Pastel.findByIdAndDelete(req.params.id);

    if (!pastel) {
      return res.status(404).json({ message: 'Pastel no encontrado.' });
    }

    res.status(200).json({
      message: 'Pastel eliminado exitosamente.',
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el pastel.', error: error.message });
  }
});

module.exports = router;
