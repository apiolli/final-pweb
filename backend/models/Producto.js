const mongoose = require('mongoose');

function esUrlDeImagen(valor) {
  if (!/^https?:\/\//i.test(valor)) return false;
  try {
    return Boolean(new URL(valor).hostname);
  } catch {
    return false;
  }
}

const productoSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  descripcion: { type: String, required: true, trim: true },
  precio: {
    type: Number,
    required: true,
    validate: {
      validator: precio => Number.isFinite(precio) && precio > 0,
      message: 'El precio debe ser un número mayor que 0.'
    }
  },
  // En minúsculas para que "Video" y "video" sean la misma categoría.
  categoria: { type: String, required: true, trim: true, lowercase: true },
  stock: {
    type: Number,
    required: true,
    validate: {
      validator: stock => Number.isSafeInteger(stock) && stock >= 0,
      message: 'El stock debe ser un número entero mayor o igual a 0.'
    }
  },
  imagen: {
    type: String,
    required: true,
    trim: true,
    validate: { validator: esUrlDeImagen, message: 'La imagen debe ser una URL HTTP o HTTPS válida.' }
  },
  fechaCreacion: { type: Date, default: Date.now }
}, { versionKey: false });

module.exports = mongoose.model('Producto', productoSchema);
