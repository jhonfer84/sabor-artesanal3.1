# Sabor Artesanal - Landing Page de Vinos

## Descripción General

Esta es una landing page profesional y completamente funcional diseñada para la venta de vinos artesanales únicos de la marca **Sabor Artesanal**. La página implementa las mejores prácticas de marketing digital, incluyendo un carrito de compras interactivo, formulario de compra seguro y diseño responsivo optimizado para todos los dispositivos.

## Características Principales

### 1. **Diseño Responsivo y Moderno**
- Interfaz adaptada para dispositivos móviles, tablets y computadoras de escritorio
- Colores elegantes con paleta de vinos (rojo vino #8B0000, dorado #D4AF37)
- Animaciones suaves y transiciones profesionales
- Tipografía clara y legible

### 2. **Sección Hero Impactante**
- Imagen destacada del vino de café artesanal
- Titular y subtítulo persuasivos
- Llamada a la acción principal (CTA) prominente
- Propuesta de valor clara

### 3. **Galería de Productos Interactiva**
La landing page presenta 5 vinos únicos más un pack de degustación:

| Producto | Precio | Descripción |
|----------|--------|-------------|
| Vino de Café Artesanal | $24.99 | Fusión audaz de vino tinto con notas de café tostado |
| Vino Azul de Arándanos | $26.99 | Vibrante y refrescante con sabor afrutado |
| Vino de Aguacate 8 Años | $28.99 | Suave y cremoso, semiseco con final delicado |
| Vino de Cereza | $25.99 | Elegante con notas frescas de cereza |
| Vino Tinto Seco | $22.99 | Clásico reinventado con cuerpo completo |
| Pack Degustación Premium | $99.99 | Incluye los 5 vinos + sacacorchos de regalo (-23% descuento) |

### 4. **Carrito de Compras Funcional**
- Agregar/eliminar productos dinámicamente
- Cálculo automático de subtotal, envío y total
- Visualización clara de productos seleccionados
- Contador de artículos en el header
- Persistencia de datos mediante localStorage

### 5. **Formulario de Compra Completo**
El formulario recoge información esencial del cliente:
- Nombre completo
- Correo electrónico
- Teléfono (opcional)
- Dirección de envío completa
- Ciudad y código postal
- Selección de método de pago

### 6. **Métodos de Pago Variados**
- Tarjeta de Crédito/Débito
- PayPal
- Transferencia Bancaria
- Indicador de seguridad SSL

### 7. **Sección de Testimonios**
Tres testimonios de clientes satisfechos con calificaciones de 5 estrellas que generan confianza y prueba social.

### 8. **Footer Completo**
- Información de la empresa
- Enlaces de navegación
- Datos de contacto
- Enlaces a redes sociales

## Estructura de Archivos

```
saborartesanal/
├── index.html          # Archivo HTML principal
├── css/
│   └── styles.css      # Estilos CSS completos
├── js/
│   └── script.js       # Funcionalidad JavaScript
├── images/             # Imágenes de los vinos
│   ├── vinodecafereal.png
│   ├── wmremove-transformed(1).png
│   ├── vinoabocado8años2.png
│   ├── vinodecereza.jpeg
│   └── vinotintoseco.png
└── README.md           # Este archivo
```

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Diseño responsivo con Grid y Flexbox
- **JavaScript Vanilla**: Sin dependencias externas
- **Font Awesome**: Iconos profesionales
- **localStorage**: Almacenamiento de datos del carrito

## Funcionalidades JavaScript

### Gestión del Carrito
```javascript
agregarAlCarrito(nombre, precio, imagen)
eliminarDelCarrito(index)
actualizarCarrito()
actualizarTotales()
```

### Procesamiento de Compra
```javascript
procesarCompra(event)
guardarPedido(pedido)
mostrarConfirmacion(pedido)
```

### Notificaciones
```javascript
mostrarNotificacion(mensaje)
```

## Estrategias de Marketing Implementadas

### 1. **Urgencia y Escasez**
- Mensaje destacado: "Oferta del sacacorchos de regalo válida solo para los próximos 50 pedidos"
- Crea sentido de urgencia para impulsar conversiones

### 2. **Prueba Social**
- Testimonios de clientes con 5 estrellas
- Número de reseñas para cada producto
- Genera confianza en nuevos visitantes

### 3. **Oferta Irresistible**
- Pack de degustación con descuento del 23%
- Regalo gratuito (sacacorchos premium)
- Valor agregado para aumentar el ticket promedio

### 4. **Optimización de Conversión**
- Carrito visible y accesible en todo momento
- Formulario simplificado con campos esenciales
- Múltiples métodos de pago
- Indicadores de seguridad (SSL)

### 5. **Diseño Persuasivo**
- Colores que evocan vino y lujo
- Imágenes de alta calidad de los productos
- Tipografía clara y jerárquica
- Espacios en blanco para reducir distracciones

## Cómo Usar la Landing Page

### Para Visitantes
1. Navegar por la página usando el menú o desplazándose
2. Explorar los productos y sus descripciones
3. Añadir productos al carrito
4. Desplazarse a la sección "Comprar"
5. Completar el formulario con datos de envío
6. Seleccionar método de pago
7. Hacer clic en "FINALIZAR MI COMPRA Y RECIBIR MI REGALO"
8. Recibir confirmación del pedido

### Para Administradores
Los pedidos se guardan en localStorage del navegador. Para acceder a los datos:
```javascript
// En la consola del navegador
exportarPedidos()
```

Para limpiar datos de prueba:
```javascript
limpiarDatos()
```

## Optimizaciones Realizadas

### Rendimiento
- Imágenes optimizadas en formato PNG y JPEG
- CSS minificado y organizado
- JavaScript sin dependencias externas
- Carga rápida de fuentes desde CDN

### SEO
- Meta tags descriptivos
- Estructura HTML semántica
- Títulos y descripciones claros
- URLs amigables

### Accesibilidad
- Contraste de colores adecuado
- Etiquetas de formulario asociadas
- Navegación por teclado
- Atributos alt en imágenes

### Seguridad
- Validación de formularios en cliente
- Indicadores de seguridad SSL
- Sin almacenamiento de datos sensibles en cliente
- Recomendación de usar HTTPS en producción

## Personalización

### Cambiar Precios
Editar en `index.html` los valores en los botones `agregarAlCarrito()`:
```html
onclick="agregarAlCarrito('Vino de Café Artesanal', 24.99, 'images/vinodecafereal.png')"
```

### Cambiar Costo de Envío
Editar en `js/script.js`:
```javascript
const COSTO_ENVIO = 5.00; // Cambiar este valor
```

### Actualizar Información de Contacto
Editar en `index.html` la sección footer con datos reales de la empresa.

### Cambiar Colores
Editar en `css/styles.css` las variables CSS:
```css
:root {
    --color-primary: #8B0000;    /* Rojo vino */
    --color-secondary: #D4AF37;  /* Dorado */
    /* ... más colores */
}
```

## Próximos Pasos Recomendados

1. **Integración de Pasarela de Pago**: Conectar con Stripe, PayPal o similar
2. **Base de Datos**: Migrar de localStorage a una base de datos real
3. **Email Marketing**: Implementar envío automático de confirmaciones
4. **Analytics**: Integrar Google Analytics para rastrear conversiones
5. **Optimización SEO**: Mejorar posicionamiento en buscadores
6. **Testing A/B**: Probar variaciones de copy y diseño
7. **Chat en Vivo**: Agregar soporte al cliente en tiempo real

## Soporte y Mantenimiento

Para actualizar la página o agregar nuevas funcionalidades:
- Editar `index.html` para cambios de contenido
- Modificar `css/styles.css` para cambios de diseño
- Actualizar `js/script.js` para nuevas funcionalidades

## Licencia

Esta landing page fue creada específicamente para Sabor Artesanal. Todos los derechos reservados.

---

**Versión**: 1.0  
**Fecha de Creación**: Octubre 2024  
**Última Actualización**: Octubre 2024

