const Producto = require('../models/Producto');

const camposTexto = ['nombre', 'descripcion', 'categoria', 'imagen'];
const campos = [...camposTexto, 'precio', 'stock'];
const escaparRegex = texto => texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const idValido = id => /^[a-f\d]{24}$/i.test(id);
const noEncontrado = res => res.status(404).json({ mensaje: 'Producto no encontrado.' });

function leerDatos(body, parcial = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { mensaje: 'Envía los datos del producto como un objeto JSON.' };
  }

  const datos = {};
  for (const campo of campos) {
    if (!Object.hasOwn(body, campo)) {
      if (parcial) continue;
      return { mensaje: `El campo ${campo} es obligatorio.` };
    }
    const valor = body[campo];
    if (camposTexto.includes(campo)) {
      if (typeof valor !== 'string' || !valor.trim()) {
        return { mensaje: `El campo ${campo} debe contener texto.` };
      }
      datos[campo] = valor.trim();
      continue;
    }
    if (campo === 'precio' && (!Number.isFinite(valor) || valor <= 0)) {
      return { mensaje: 'El precio debe ser un número mayor que 0.' };
    }
    if (campo === 'stock' && (!Number.isSafeInteger(valor) || valor < 0)) {
      return { mensaje: 'El stock debe ser un número entero mayor o igual a 0.' };
    }
    datos[campo] = valor;
  }
  if (Object.keys(datos).length === 0) {
    return { mensaje: 'Envía al menos un campo del producto para actualizar.' };
  }
  return { datos };
}

function responderError(error, res, next) {
  if (error.name === 'ValidationError') {
    const mensaje = Object.values(error.errors)[0]?.message ?? 'Datos de producto inválidos.';
    return res.status(400).json({ mensaje });
  }
  return next(error);
}

async function listarProductos(req, res, next) {
  try {
    const { buscar, categoria } = req.query;
    if ((buscar !== undefined && typeof buscar !== 'string') || (categoria !== undefined && typeof categoria !== 'string')) {
      return res.status(400).json({ mensaje: 'Los filtros deben ser texto.' });
    }
    const filtro = {};
    if (buscar?.trim()) filtro.nombre = { $regex: escaparRegex(buscar.trim()), $options: 'i' };
    if (categoria?.trim()) filtro.categoria = categoria.trim().toLowerCase();
    const productos = await Producto.find(filtro).sort({ fechaCreacion: -1, _id: -1 });
    return res.status(200).json(productos);
  } catch (error) {
    return next(error);
  }
}

async function obtenerProducto(req, res, next) {
  try {
    if (!idValido(req.params.id)) return noEncontrado(res);
    const producto = await Producto.findById(req.params.id);
    if (!producto) return noEncontrado(res);
    return res.status(200).json(producto);
  } catch (error) {
    return next(error);
  }
}

async function crearProducto(req, res, next) {
  try {
    const { datos, mensaje } = leerDatos(req.body);
    if (mensaje) return res.status(400).json({ mensaje });
    const producto = await Producto.create(datos);
    return res.status(201).json(producto);
  } catch (error) {
    return responderError(error, res, next);
  }
}

async function actualizarProducto(req, res, next) {
  try {
    if (!idValido(req.params.id)) return noEncontrado(res);
    const { datos, mensaje } = leerDatos(req.body, true);
    if (mensaje) return res.status(400).json({ mensaje });
    const producto = await Producto.findByIdAndUpdate(req.params.id, { $set: datos }, {
      returnDocument: 'after',
      runValidators: true
    });
    if (!producto) return noEncontrado(res);
    return res.status(200).json(producto);
  } catch (error) {
    return responderError(error, res, next);
  }
}

async function eliminarProducto(req, res, next) {
  try {
    if (!idValido(req.params.id)) return noEncontrado(res);
    const producto = await Producto.findByIdAndDelete(req.params.id);
    if (!producto) return noEncontrado(res);
    return res.status(200).json({ mensaje: 'Producto eliminado correctamente.' });
  } catch (error) {
    return next(error);
  }
}

module.exports = { listarProductos, obtenerProducto, crearProducto, actualizarProducto, eliminarProducto };
