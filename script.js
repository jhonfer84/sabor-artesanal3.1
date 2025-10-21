// ===== GESTIÓN DEL CARRITO =====
let carrito = [];
const COSTO_ENVIO = 5.00;

// Agregar producto al carrito
function agregarAlCarrito(nombre, precio, imagen) {
    const producto = {
        id: Date.now(),
        nombre: nombre,
        precio: precio,
        imagen: imagen
    };
    
    carrito.push(producto);
    actualizarCarrito();
    mostrarNotificacion(`${nombre} añadido al carrito`);
}

// Actualizar visualización del carrito
function actualizarCarrito() {
    const carritoItems = document.getElementById('carritoItems');
    const carritoCount = document.getElementById('carritoCount');
    
    // Actualizar contador
    carritoCount.textContent = carrito.length;
    
    // Limpiar contenedor
    carritoItems.innerHTML = '';
    
    if (carrito.length === 0) {
        carritoItems.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío. Selecciona productos arriba.</p>';
        actualizarTotales();
        return;
    }
    
    // Mostrar items del carrito
    carrito.forEach((item, index) => {
        const itemHTML = `
            <div class="carrito-item">
                <div class="carrito-item-imagen">
                    <img src="${item.imagen}" alt="${item.nombre}">
                </div>
                <div class="carrito-item-info">
                    <div class="carrito-item-nombre">${item.nombre}</div>
                    <div class="carrito-item-precio">$${item.precio.toFixed(2)}</div>
                </div>
                <div class="carrito-item-eliminar" onclick="eliminarDelCarrito(${index})">
                    <i class="fas fa-trash"></i>
                </div>
            </div>
        `;
        carritoItems.innerHTML += itemHTML;
    });
    
    actualizarTotales();
}

// Eliminar producto del carrito
function eliminarDelCarrito(index) {
    const nombreProducto = carrito[index].nombre;
    carrito.splice(index, 1);
    actualizarCarrito();
    mostrarNotificacion(`${nombreProducto} eliminado del carrito`);
}

// Actualizar totales
function actualizarTotales() {
    const subtotal = carrito.reduce((total, item) => total + item.precio, 0);
    const total = subtotal + COSTO_ENVIO;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// ===== PROCESAMIENTO DEL FORMULARIO =====
function procesarCompra(event) {
    event.preventDefault();
    
    // Validar que haya productos en el carrito
    if (carrito.length === 0) {
        alert('Por favor, añade al menos un producto al carrito.');
        return;
    }
    
    // Obtener datos del formulario
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const direccion = document.getElementById('direccion').value;
    const ciudad = document.getElementById('ciudad').value;
    const codigopostal = document.getElementById('codigopostal').value;
    const metodo = document.querySelector('input[name="metodo"]:checked').value;
    
    // Crear objeto de pedido
    const pedido = {
        cliente: {
            nombre: nombre,
            email: email,
            telefono: telefono,
            direccion: direccion,
            ciudad: ciudad,
            codigopostal: codigopostal
        },
        productos: carrito,
        metodoPago: metodo,
        subtotal: carrito.reduce((total, item) => total + item.precio, 0),
        envio: COSTO_ENVIO,
        total: carrito.reduce((total, item) => total + item.precio, 0) + COSTO_ENVIO,
        fecha: new Date().toLocaleString('es-ES'),
        regalo: 'Sacacorchos Premium'
    };
    
    // Guardar pedido en localStorage (simulación de base de datos)
    guardarPedido(pedido);
    
    // Mostrar confirmación
    mostrarConfirmacion(pedido);
    
    // Limpiar formulario y carrito
    document.getElementById('formCompra').reset();
    carrito = [];
    actualizarCarrito();
}

// Guardar pedido (simulación)
function guardarPedido(pedido) {
    let pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    pedidos.push(pedido);
    localStorage.setItem('pedidos', JSON.stringify(pedidos));
    
    // Log en consola para verificación
    console.log('Pedido guardado:', pedido);
}

// Mostrar modal de confirmación
function mostrarConfirmacion(pedido) {
    const modal = document.getElementById('modalConfirmacion');
    const mensajeModal = document.getElementById('modalMensaje');
    
    const detalles = `
        <strong>Detalles del Pedido:</strong><br>
        Cliente: ${pedido.cliente.nombre}<br>
        Email: ${pedido.cliente.email}<br>
        Dirección: ${pedido.cliente.direccion}, ${pedido.cliente.ciudad}<br>
        <br>
        <strong>Productos:</strong><br>
        ${pedido.productos.map(p => `${p.nombre}: $${p.precio.toFixed(2)}`).join('<br>')}<br>
        <br>
        <strong>Total: $${pedido.total.toFixed(2)}</strong><br>
        <strong>Regalo: ${pedido.regalo}</strong>
    `;
    
    mensajeModal.innerHTML = detalles;
    modal.style.display = 'block';
}

// Cerrar modal
function cerrarModal() {
    document.getElementById('modalConfirmacion').style.display = 'none';
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('modalConfirmacion');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// ===== NOTIFICACIONES =====
function mostrarNotificacion(mensaje) {
    // Crear elemento de notificación
    const notificacion = document.createElement('div');
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #8B0000 0%, #a00000 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 999;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    notificacion.textContent = mensaje;
    
    document.body.appendChild(notificacion);
    
    // Remover notificación después de 3 segundos
    setTimeout(() => {
        notificacion.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            notificacion.remove();
        }, 300);
    }, 3000);
}

// ===== EFECTOS Y EVENTOS =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar carrito
    actualizarCarrito();
    
    // Agregar efecto de scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Validación en tiempo real del formulario
    const formInputs = document.querySelectorAll('#formCompra input[type="text"], #formCompra input[type="email"], #formCompra input[type="tel"]');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '' && this.hasAttribute('required')) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '#e0e0e0';
            }
        });
    });
});

// ===== ANIMACIÓN DE SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos de producto
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.producto-card').forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
});

// ===== FUNCIONALIDAD ADICIONAL =====

// Función para exportar pedidos (para administrador)
function exportarPedidos() {
    const pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    console.log('Todos los pedidos:', pedidos);
    return pedidos;
}

// Función para limpiar localStorage (solo para desarrollo)
function limpiarDatos() {
    if (confirm('¿Estás seguro de que deseas limpiar todos los datos?')) {
        localStorage.removeItem('pedidos');
        carrito = [];
        actualizarCarrito();
        alert('Datos limpiados.');
    }
}

// Agregar estilos para animación de fadeOut
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(20px);
        }
    }
`;
document.head.appendChild(style);

