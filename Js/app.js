// 1. IMPORTAMOS LA LÓGICA )
import { 
    agregarAlCarritoLogica, 
    eliminarDelCarritoLogica, 
    sumarCantidadLogica, 
    restarCantidadLogica, 
    calcularTotales,
    formatoMoneda 
} from '../Js/logic.js';

// --- DATOS (Productos) ---
const productosBD = [
    // Computación
    { id: 1, nombre: 'Laptop Gamer Pro', precio: 4500000, imagen: '💻' },
    { id: 2, nombre: 'Monitor UltraWide', precio: 1800000, imagen: '🖥️' },
    { id: 3, nombre: 'Teclado Mecánico RGB', precio: 320000, imagen: '⌨️' },
    { id: 4, nombre: 'Mouse Inalámbrico', precio: 150000, imagen: '🖱️' },
    
    // Audio y Video
    { id: 5, nombre: 'Auriculares Noise Cancel', precio: 450000, imagen: '🎧' },
    { id: 6, nombre: 'Cámara Reflex 4K', precio: 2800000, imagen: '📷' },
    { id: 7, nombre: 'Parlante Bluetooth', precio: 210000, imagen: '🔊' },
    
    // Móviles y Wearables
    { id: 8, nombre: 'Smartphone X 256GB', precio: 3800000, imagen: '📱' },
    { id: 9, nombre: 'Smartwatch Series 7', precio: 1200000, imagen: '⌚' },
    { id: 10, nombre: 'Tablet Gráfica', precio: 1500000, imagen: '📟' },

    // Gaming y Ocio
    { id: 11, nombre: 'Consola Next-Gen', precio: 2900000, imagen: '🎮' },
    { id: 12, nombre: 'Gafas Realidad Virtual', precio: 2100000, imagen: '🥽' },
    { id: 13, nombre: 'Drone con Cámara', precio: 1800000, imagen: '🚁' },

    // Componentes y Accesorios
    { id: 14, nombre: 'Tarjeta Gráfica RTX', precio: 4200000, imagen: '💾' },
    { id: 15, nombre: 'Silla Ergonómica', precio: 850000, imagen: '🪑' }
    
];

// --- ESTADO ---
let carrito = []; 

// --- DOM ---
const contenedorProductos = document.getElementById('contenedor-productos');
const contenedorCarrito = document.getElementById('contenedor-carrito');
const precioSubtotal = document.getElementById('precio-subtotal');
const contadorBadge = document.getElementById('contador-badge');
const btnVaciar = document.getElementById('btn-vaciar');

// --- FUNCIONES QUE USAN LA LÓGICA ---

// Renderizar Productos
const renderizarProductos = () => {
    contenedorProductos.innerHTML = productosBD.map(producto => `
        <div class="card">
            <div style="font-size: 4rem; text-align: center;">${producto.imagen}</div>
            <h3>${producto.nombre}</h3>
            <p class="precio">${formatoMoneda(producto.precio)}</p> 
            <button class="btn-agregar" data-id="${producto.id}">Agregar</button>
        </div>
    `).join('');
};

// Renderizar Carrito (Aquí usamos calcularTotales)
const renderizarCarrito = () => {
    contenedorCarrito.innerHTML = '';
    
    // Usamos la lógica importada para obtener los números
    const totales = calcularTotales(carrito);

    if (carrito.length === 0) {
        contenedorCarrito.innerHTML = '<p class="carrito-vacio">Vacío</p>';
        precioSubtotal.innerText = '$0';
        contadorBadge.innerText = '0';
        return;
    }

    contenedorCarrito.innerHTML = carrito.map(item => `
        <div class="item-carrito">
            <strong>${item.nombre}</strong>
            <div class="controles-cantidad">
                <button class="btn-restar" data-id="${item.id}">-</button>
                <span>${item.cantidad}</span>
                <button class="btn-sumar" data-id="${item.id}">+</button>
            </div>
            <div>${formatoMoneda(item.precio * item.cantidad)}</div>
            <button class="btn-danger btn-eliminar" data-id="${item.id}">X</button>
        </div>
    `).join('');

    // Actualizamos DOM con los datos calculados en logic.js
    precioSubtotal.innerHTML = `
        Subtotal: ${formatoMoneda(totales.subtotal)} <br>
        IVA (19%): ${formatoMoneda(totales.iva)} <br>
        <strong>Total: ${formatoMoneda(totales.total)}</strong>
    `;
    contadorBadge.innerText = totales.cantidadItems;
};

// --- MANIPULADORES DE ESTADO 
const agregar = (id) => {
    const producto = productosBD.find(p => p.id === id)
    carrito = agregarAlCarritoLogica(carrito, producto);
    actualizarApp();
};

const eliminar = (id) => {
    carrito = eliminarDelCarritoLogica(carrito, id);
    actualizarApp();
};

const sumar = (id) => {
    carrito = sumarCantidadLogica(carrito, id);
    actualizarApp();
};

const restar = (id) => {
    const item = carrito.find(i => i.id === id);
    if (item.cantidad === 1) {
        eliminar(id);
    } else {
        carrito = restarCantidadLogica(carrito, id);
        actualizarApp();
    }
};

const actualizarApp = () => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    renderizarCarrito();
};

// --- EVENTOS ---
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('carrito')) {
        carrito = JSON.parse(localStorage.getItem('carrito'));
    }
    renderizarProductos();
    renderizarCarrito();
});

contenedorProductos.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-agregar')) {
        agregar(parseInt(e.target.dataset.id));
    }
});

contenedorCarrito.addEventListener('click', (e) => {
    const id = parseInt(e.target.dataset.id);
    if (e.target.classList.contains('btn-eliminar')) eliminar(id);
    if (e.target.classList.contains('btn-sumar')) sumar(id);
    if (e.target.classList.contains('btn-restar')) restar(id);
});

btnVaciar.addEventListener('click', () => {
    carrito = [];
    actualizarApp();
});