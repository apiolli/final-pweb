// Limpia lo que dejó la antigua capa mock en el navegador. Sus ids y su
// token "mock.*" no existen en el backend real. Se importa antes que los
// stores para que no rehidraten esos datos.
if (localStorage.getItem('nodo-db') !== null) {
  for (const clave of ['nodo-db', 'nodo-sesion', 'nodo-token', 'nodo-carrito']) {
    localStorage.removeItem(clave)
  }
}
