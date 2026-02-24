// logic.test.js
import { 
    agregarAlCarritoLogica, 
    eliminarDelCarritoLogica, 
    sumarCantidadLogica, 
    restarCantidadLogica, 
    calcularTotales,
    formatoMoneda 
} from '../Js/logic.js'; // Asegúrate de que la ruta apunte a donde guardaste logic.js

describe('Pruebas Unitarias del Carrito de Compras', () => {

    // Datos de prueba (Mocks)
    const productoMock = { id: 1, nombre: 'Laptop', precio: 1000 };
    const productoMock2 = { id: 2, nombre: 'Mouse', precio: 50 };

    test('formatoMoneda debe formatear correctamente a pesos colombianos', () => {
        const resultado = formatoMoneda(1500);
        // \s? significa: "puede que haya un espacio aquí, o puede que no"
        expect(resultado).toMatch(/\$\s?1\.500/);
    });

    test('agregarAlCarritoLogica debe agregar un producto nuevo', () => {
        const carrito = [];
        const nuevoCarrito = agregarAlCarritoLogica(carrito, productoMock);
        
        expect(nuevoCarrito).toHaveLength(1);
        expect(nuevoCarrito[0].id).toBe(1);
        expect(nuevoCarrito[0].cantidad).toBe(1);
    });

    test('agregarAlCarritoLogica debe incrementar cantidad si ya existe', () => {
        const carrito = [{ ...productoMock, cantidad: 1 }];
        const nuevoCarrito = agregarAlCarritoLogica(carrito, productoMock);
        
        expect(nuevoCarrito).toHaveLength(1);
        expect(nuevoCarrito[0].cantidad).toBe(2);
    });

    test('eliminarDelCarritoLogica debe quitar un producto por ID', () => {
        const carrito = [
            { ...productoMock, cantidad: 1 },
            { ...productoMock2, cantidad: 1 }
        ];
        const nuevoCarrito = eliminarDelCarritoLogica(carrito, 1); // Eliminamos ID 1
        
        expect(nuevoCarrito).toHaveLength(1);
        expect(nuevoCarrito[0].id).toBe(2);
    });

    test('sumarCantidadLogica debe incrementar en 1 la cantidad', () => {
        const carrito = [{ ...productoMock, cantidad: 5 }];
        const nuevoCarrito = sumarCantidadLogica(carrito, 1);
        
        expect(nuevoCarrito[0].cantidad).toBe(6);
    });

    test('restarCantidadLogica debe disminuir en 1 la cantidad', () => {
        const carrito = [{ ...productoMock, cantidad: 5 }];
        const nuevoCarrito = restarCantidadLogica(carrito, 1);
        
        expect(nuevoCarrito[0].cantidad).toBe(4);
    });

    test('restarCantidadLogica NO debe disminuir si la cantidad es 0 (protección extra)', () => {
        // Aunque la UI maneja esto, la lógica debe ser robusta
        const carrito = [{ ...productoMock, cantidad: 0 }];
        const nuevoCarrito = restarCantidadLogica(carrito, 1);
        
        expect(nuevoCarrito[0].cantidad).toBe(0); // No debe pasar a -1
    });

    test('calcularTotales debe retornar subtotal, iva y total correctos', () => {
        const carrito = [
            { id: 1, precio: 1000, cantidad: 2 }, // Total: 2000
            { id: 2, precio: 100, cantidad: 1 }   // Total: 100
        ];
        // Total esperado: 2100
        // IVA esperado (19%): 399
        // Subtotal esperado: 1701
        
        const resultado = calcularTotales(carrito);
        
        expect(resultado.total).toBe(2100);
        expect(resultado.iva).toBeCloseTo(399); 
        expect(resultado.subtotal).toBeCloseTo(1701);
        expect(resultado.cantidadItems).toBe(3);
    });
});