let carrito = [];

function agregarAlCarrito(nombre, precio, cantidad) {
  cantidad = parseInt(cantidad);

  // Verificar si ya existe el producto en el carrito
  const productoExistente = carrito.find(item => item.nombre === nombre);
  if (productoExistente) {
    productoExistente.cantidad += cantidad;
  } else {
    carrito.push({ nombre, precio, cantidad });
  }

  mostrarCarrito();
}

function mostrarCarrito() {
  const lista = document.getElementById("lista-carrito");
  lista.innerHTML = "";

  let total = 0;

  carrito.forEach((item, index) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;

    lista.innerHTML += `
      <li>
        ${item.nombre} (x${item.cantidad}) - $${subtotal}
        <button onclick="eliminarDelCarrito(${index})">❌</button>
      </li>
    `;
  });

  document.getElementById("total").innerText = total;
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  mostrarCarrito();
}

function enviarPedido() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }

  let mensaje = "Hola, quiero hacer el siguiente pedido:%0A";
  let total = 0;

  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    mensaje += `- ${item.nombre} (x${item.cantidad}) = $${subtotal}%0A`;
    total += subtotal;
  });

  mensaje += `%0ATotal: $${total}`;

  const telefono = "56961198379"; // Cambia al número del negocio
  const url = `https://wa.me/${telefono}?text=${mensaje}`;
  window.open(url, "_blank");

  // 🔄 Recargar después de enviar
  setTimeout(() => {
    location.reload();
  }, 2000);
}

