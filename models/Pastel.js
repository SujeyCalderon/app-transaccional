const mongoose = require('mongoose');

const pastelSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true,
  },
  descripcion: {
    type: String,
    required: [true, 'La descripción es obligatoria'],
    trim: true,
  },
  precio: {
    type: Number,
    required: [true, 'El precio es obligatorio'],
    min: 0,
  },
  categoria: {
    type: String,
    required: [true, 'La categoría es obligatoria'],
    enum: ['Pasteles', 'Cupcakes', 'Galletas', 'Pays', 'Postres'],
    default: 'Pasteles',
  },
  imagen: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Pastel', pastelSchema);
