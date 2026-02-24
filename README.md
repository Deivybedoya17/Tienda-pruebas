🛒 Deivy Store - Carrito de Compras Tecnologicas
Este proyecto es una simulación de un carrito de compras desarrollado con JavaScript Vanilla, aplicando principios de Programación Funcional y pruebas unitarias con Jest.

🚀 Guía de Uso Rápido
Ejecución del Proyecto
1.Abrir el archivo Index.html utilizando la extensión Live Server en VS Code.

Ejecución de Pruebas
1.Instalar dependencias: npm install
2.Correr tests: npm test

Reporte de Cobertura
1.Generar reporte: npm test -- --coverage
2.Ver visualmente: Abrir coverage/lcov-report/index.html en el navegador.

Uso de JSDOM
¿Qué es? Es una biblioteca que implementa los estándares de la web (HTML, DOM, etc.) en Node.js.
¿Para qué sirve? Permite ejecutar pruebas que interactúan con el DOM (como botones o textos) sin necesidad de abrir un navegador real.

Prueba Demostrativa
JavaScript
/** @jest-environment jsdom */
test('Debe actualizar el texto del total en el DOM', () => {
    document.body.innerHTML = '<span id="total-precio">0</span>';
    const el = document.getElementById('total-precio');
    el.textContent = '1500';
    expect(el.textContent).toBe('1500');
});

Configuración de Umbrales (Thresholds)
Se configuran en el archivo package.json o jest.config.js para asegurar que el proyecto no pierda calidad:

JSON
----------|---------|----------|---------|---------|-------------------
File      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
----------|---------|----------|---------|---------|-------------------
All files |     100 |       80 |     100 |     100 |                   
 logic.js |     100 |       80 |     100 |     100 | 15-37             
----------|---------|----------|---------|---------|-------------------

Tipos de Cobertura
Functions: Porcentaje de funciones definidas que fueron llamadas. 
Lines: Porcentaje de líneas físicas del archivo ejecutadas.
Statements: Porcentaje de sentencias o instrucciones individuales procesadas.
Branches: Porcentaje de caminos lógicos (if/else, switch) evaluados.

## 🧪 Pruebas y Cobertura (Testing & Coverage)

Este proyecto utiliza **Jest** como framework de pruebas y **jsdom** para la simulación del entorno del navegador.

### 1. Instalar las dependencias
Antes de correr las pruebas por primera vez, asegúrate de tener instaladas las herramientas necesarias:
```bash
npm install
npm test  para las pruebas unitarias
npm test -- --coverage para generar reportes de cobertura
```

REFLEXION
Lo mas dificil de cubrir fueron las pruebas(ramas) de como se hacen, como se implementan ya que es un nuevo tema para mi es interesante ver como se le hacen pruebas tecnicas sencillas a una pagina sencillas, tambien es bueno aprender sobre las pruebas ya que con ellas se abarcan todos los caminos y si algo te queda mal, es malo y no hay caminos ocultos ni nada.