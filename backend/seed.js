require('dotenv').config({ quiet: true });

const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const Producto = require('./models/Producto');
const Usuario = require('./models/Usuario');
const productos = require('./data/productosSeed');

async function sembrar() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('Configura MONGODB_URI antes de ejecutar el seed.');

  await mongoose.connect(uri);

  const usuarios = [
    { nombre: 'Administrador', email: 'admin@tienda.com', password: await bcrypt.hash('admin123', 10), rol: 'admin' },
    { nombre: 'Cliente de prueba', email: 'cliente@tienda.com', password: await bcrypt.hash('cliente123', 10), rol: 'cliente' }
  ];

  // La colección compartida se llama pedidos. Se limpia aunque el modelo aún no esté integrado.
  await mongoose.connection.collection('pedidos').deleteMany({});
  await Producto.deleteMany({});
  await Usuario.deleteMany({});

  await Producto.insertMany(productos);
  await Usuario.insertMany(usuarios);
  console.log(`Seed listo: ${productos.length} productos, un administrador y un cliente de prueba.`);
}

sembrar()
  .catch(error => {
    console.error('Error al sembrar los datos:', error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
