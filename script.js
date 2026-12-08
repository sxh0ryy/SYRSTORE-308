// =====================================
// SYR STORE - CARRITO DE COMPRAS
// =====================================

let carrito = JSON.parse(localStorage.getItem("carritoSYR")) || [];

// Guardar carrito
function guardarCarrito() {
    localStorage.setItem("carritoSYR", JSON.stringify(carrito));
}

// Agregar productos
function agregarProducto(nombre, precio) {

    let producto = carrito.find(
        elemento => elemento.nombre === nombre
    );

    if (producto) {
        producto.cantidad++;
    } else {
        carrito.push({
            nombre: nombre,
            precio: Number(precio),
            cantidad: 1
        });
    }

    guardarCarrito();
    mostrarCarrito();

    alert(nombre + " se agrego al carrito");
}

// Aumentar cantidad
function aumentarCantidad(nombre) {

    let producto = carrito.find(
        elemento => elemento.nombre === nombre
    );

    if (producto) {
        producto.cantidad++;
    }

    guardarCarrito();
    mostrarCarrito();
}

// Disminuir cantidad
function disminuirCantidad(nombre) {

    let producto = carrito.find(
        elemento => elemento.nombre === nombre
    );

    if (producto) {
        producto.cantidad--;

        if (producto.cantidad <= 0) {
            eliminarProducto(nombre);
            return;
        }
    }

    guardarCarrito();
    mostrarCarrito();
}

// Eliminar producto
function eliminarProducto(nombre) {

    carrito = carrito.filter(
        elemento => elemento.nombre !== nombre
    );

    guardarCarrito();
    mostrarCarrito();
}

// Calcular total
function calcularTotal() {

    return carrito.reduce(
        (total, producto) =>
            total + producto.precio * producto.cantidad,
        0
    );
}

// Mostrar carrito
function mostrarCarrito() {

    const lista = document.getElementById("listaCarrito");
    const totalElemento = document.getElementById("total");

    if (!lista || !totalElemento) return;

    lista.innerHTML = "";

    if (carrito.length === 0) {
        lista.innerHTML = "<p>Tu carrito esta vacio.</p>";
    }

    carrito.forEach(producto => {

        let subtotal = producto.precio * producto.cantidad;

        lista.innerHTML += `
            <div class="producto-carrito">

                <h3>${producto.nombre}</h3>

                <p>Precio: $${producto.precio.toFixed(2)}</p>

                <div class="controles-cantidad">

                    <button onclick="disminuirCantidad('${producto.nombre}')">
                        -
                    </button>

                    <span>${producto.cantidad}</span>

                    <button onclick="aumentarCantidad('${producto.nombre}')">
                        +
                    </button>

                </div>

                <p>Subtotal: $${subtotal.toFixed(2)}</p>

                <button onclick="eliminarProducto('${producto.nombre}')">
                    Eliminar
                </button>

            </div>
        `;
    });

    totalElemento.textContent = calcularTotal().toFixed(2);
}

// =====================================
// METODOS DE PAGO
// =====================================

function cambiarMetodoPago() {

    const metodo = document.getElementById("metodoPago").value;

    const efectivo = document.getElementById("pagoEfectivo");

    if (!efectivo) return;

    if (metodo === "Efectivo") {
        efectivo.style.display = "block";
    } else {
        efectivo.style.display = "none";
    }

    const cambio = document.getElementById("cambio");

    if (cambio) {
        cambio.textContent = "0.00";
    }
}

// Calcular cambio
function calcularCambio() {

    const recibido = Number(
        document.getElementById("dineroRecibido").value
    );

    const total = calcularTotal();

    const cambioElemento = document.getElementById("cambio");

    if (!cambioElemento) return;

    if (recibido >= total) {
        cambioElemento.textContent =
            (recibido - total).toFixed(2);
    } else {
        cambioElemento.textContent = "Pago insuficiente";
    }
}

// =====================================
// FINALIZAR COMPRA Y GENERAR TICKET
// =====================================

function finalizarCompra() {

    if (carrito.length === 0) {
        alert("Tu carrito esta vacio.");
        return;
    }

    const metodo = document.getElementById("metodoPago").value;

    if (!metodo) {
        alert("Selecciona un metodo de pago.");
        return;
    }

    const total = calcularTotal();

    let recibido = 0;
    let cambio = 0;

    if (metodo === "Efectivo") {

        recibido = Number(
            document.getElementById("dineroRecibido").value
        );

        if (!Number.isFinite(recibido) || recibido < total) {
            alert("El dinero recibido es insuficiente.");
            return;
        }

        cambio = recibido - total;
    }

    // Generar fecha
    const fecha = new Date().toLocaleString("es-MX");

    // Crear contenido del ticket
    let contenido = `
        <div class="ticket">

            <h2>SYR STORE</h2>

            <p>Gracias por tu compra</p>

            <hr>

            <p>Fecha: ${fecha}</p>

            <p>Metodo de pago: ${metodo}</p>

            <hr>

            <h3>Productos</h3>
    `;

    carrito.forEach(producto => {

        contenido += `
            <p>
                ${producto.nombre}
                x${producto.cantidad}
                - $${(producto.precio * producto.cantidad).toFixed(2)}
            </p>
        `;
    });

    contenido += `
            <hr>

            <h3>Total: $${total.toFixed(2)}</h3>
    `;

    if (metodo === "Efectivo") {
        contenido += `
            <p>Dinero recibido: $${recibido.toFixed(2)}</p>
            <p>Cambio: $${cambio.toFixed(2)}</p>
        `;
    }

    contenido += `
            <hr>

            <p>¡Gracias por elegir SYR STORE!</p>

        </div>
    `;

    // Mostrar ticket
    const ticket = document.getElementById("ticket");

    if (ticket) {
        ticket.innerHTML = contenido;
        ticket.style.display = "block";
    }

    // Limpiar carrito después de generar ticket
    carrito = [];

    guardarCarrito();
    mostrarCarrito();

    const dinero = document.getElementById("dineroRecibido");

    if (dinero) {
        dinero.value = "";
    }

    cambiarMetodoPago();
}

// Imprimir ticket
function imprimirTicket() {

    const ticket = document.getElementById("ticket");

    if (!ticket || !ticket.innerHTML.trim()) {
        alert("Primero realiza una compra.");
        return;
    }

    window.print();
}

// Mostrar carrito al cargar la pagina
document.addEventListener("DOMContentLoaded", function() {

    mostrarCarrito();

    const metodo = document.getElementById("metodoPago");

    if (metodo) {
        cambiarMetodoPago();
    }

});