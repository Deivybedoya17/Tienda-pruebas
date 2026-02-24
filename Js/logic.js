export const formatoMoneda = (precio) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(precio);
};

/**
 * 2. Lógica para Agregar un producto
 * Recibe: el carrito actual y el producto nuevo.
 * Retorna: Un NUEVO array con el producto agregado o incrementado.
 */
export const agregarAlCarritoLogica = (carrito, producto) => {
    const existe = carrito.find(item => item.id === producto.id);
    
    if (existe) {
        return carrito.map(item => 
            item.id === producto.id 
                ? { ...item, cantidad: item.cantidad + 1 } 
                : item
        );
    }
    
    return [...carrito, { ...producto, cantidad: 1 }];
};

/**
 * 3. Lógica para Eliminar un producto
 */
export const eliminarDelCarritoLogica = (carrito, id) => {
    return carrito.filter(item => item.id !== id);
};

/**
 * 4. Lógica para Sumar cantidad (+)
 */
export const sumarCantidadLogica = (carrito, id) => {
    return carrito.map(item => 
        item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
    );
};

/**
 * 5. Lógica para Restar cantidad (-)
 * Maneja el caso borde: si llega a 0, ¿qué pasa? (Aquí solo restamos, la validación de borrar se puede hacer antes o aquí mismo).
 */
export const restarCantidadLogica = (carrito, id) => {
    return carrito.map(item => {
        if (item.id === id && item.cantidad > 0) {
            return { ...item, cantidad: item.cantidad - 1 };
        }
        return item;
    });
};

/**
 * 6. Lógica de Totales e Impuestos
 * Retorna un objeto con todos los cálculos listos.
 */
export const calcularTotales = (carrito) => {
    const total = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    const iva = total * 0.19;
    const subtotal = total - iva;
    const cantidadItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

    return {
        subtotal,
        iva,
        total,
        cantidadItems
    };
};