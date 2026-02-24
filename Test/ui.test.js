/**
 * @jest-environment jsdom
 */

import { calcularTotales, formatoMoneda } from '../Js/logic.js';

describe('Pruebas de Interfaz (DOM) con jsdom', () => {
    
    test('Debe actualizar el elemento del Total en el HTML', () => {
        // 1. Simulamos el pedazo de HTML necesario
        document.body.innerHTML = `
            <div id="precio-subtotal"></div>
        `;

        const precioSubtotalElemento = document.getElementById('precio-subtotal');
        
        // 2. Simulamos datos de un carrito
        const carritoMock = [
            { id: 1, nombre: 'Laptop', precio: 1000, cantidad: 2 }
        ];

        // 3. Ejecutamos la lógica de cálculo
        const totales = calcularTotales(carritoMock);
        
        // 4. Simulamos lo que haría app.js: Inyectar el resultado en el DOM
        precioSubtotalElemento.innerText = formatoMoneda(totales.total);

        // 5. Verificación (Assert)
        // Verificamos que el HTML ahora contenga el precio formateado
        expect(precioSubtotalElemento.innerText).toMatch(/\$\s?2\.000/);
    });
});