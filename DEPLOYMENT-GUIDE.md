# 🚀 Guía de Despliegue en Vercel

Esta guía te mostrará cómo desplegar tu landing page de Sabor Artesanal en Vercel de forma permanente.

---

## ¿Por qué Vercel?

✅ **Gratuito** - No cuesta nada para sitios estáticos
✅ **Rápido** - CDN global, carga en < 1 segundo
✅ **Seguro** - HTTPS automático
✅ **Fácil** - Solo 3 pasos
✅ **Profesional** - Dominio personalizado
✅ **Confiable** - Uptime 99.99%

---

## Requisitos Previos

- Una cuenta de GitHub (gratuita)
- Una cuenta de Vercel (gratuita)
- El dominio www.saborartesanal.com (opcional, puedes usar el dominio de Vercel)

---

## Paso 1: Crear Cuenta en GitHub

1. Ve a https://github.com/signup
2. Completa el formulario de registro
3. Verifica tu email
4. Crea una contraseña segura

**Tiempo:** 5 minutos

---

## Paso 2: Subir Código a GitHub

### Opción A: Usando Git (Recomendado)

```bash
# 1. Crea un nuevo repositorio en GitHub
# Ve a https://github.com/new
# Nombre: saborartesanal
# Descripción: Landing page de vinos artesanales

# 2. En tu terminal, ejecuta:
cd /home/ubuntu/saborartesanal

# 3. Añade el repositorio remoto
git remote add origin https://github.com/TU_USUARIO/saborartesanal.git

# 4. Sube el código
git branch -M main
git push -u origin main
```

### Opción B: Usando GitHub Desktop

1. Descarga GitHub Desktop desde https://desktop.github.com
2. Abre la carpeta `/home/ubuntu/saborartesanal`
3. Publica el repositorio
4. Completa los detalles

**Tiempo:** 10 minutos

---

## Paso 3: Conectar Vercel a GitHub

1. Ve a https://vercel.com/signup
2. Haz clic en "Continue with GitHub"
3. Autoriza Vercel para acceder a tus repositorios
4. Selecciona el repositorio `saborartesanal`
5. Haz clic en "Import"

**Configuración automática:**
- Vercel detectará automáticamente que es un sitio estático
- Configurará el despliegue automático
- Asignará un dominio temporal (ej: saborartesanal.vercel.app)

**Tiempo:** 5 minutos

---

## Paso 4: Configurar Dominio Personalizado (Opcional)

Si tienes el dominio www.saborartesanal.com:

1. En Vercel, ve a Settings → Domains
2. Añade tu dominio personalizado
3. Sigue las instrucciones para actualizar los DNS
4. Espera 24-48 horas para que se propague

**Tiempo:** 30 minutos (+ 24-48 horas de propagación)

---

## Paso 5: Despliegue Automático

Una vez configurado, cada vez que hagas cambios:

1. Edita los archivos localmente
2. Ejecuta:
   ```bash
   git add .
   git commit -m "Descripción del cambio"
   git push origin main
   ```
3. Vercel detectará los cambios automáticamente
4. Desplegará la nueva versión en segundos

**¡Sin necesidad de hacer nada más!**

---

## Estructura de Archivos Recomendada

```
saborartesanal/
├── index-conversion-optimized.html    ← Página principal
├── css/
│   ├── styles.min.css                ← CSS minificado
│   └── styles.css                    ← CSS original
├── js/
│   ├── script.min.js                 ← JavaScript minificado
│   └── script.js                     ← JavaScript original
├── images/
│   └── optimized/                    ← Imágenes comprimidas
│       ├── vinodecafereal.png
│       ├── vino-blueberry.png
│       ├── vino-abocado.png
│       ├── vino-cereza.jpg
│       └── vino-tinto.png
├── vercel.json                       ← Configuración de Vercel
├── .gitignore                        ← Archivos a ignorar
├── README.md                         ← Documentación
├── CONVERSION-STRATEGY.md            ← Estrategia de conversión
└── OPTIMIZATION-REPORT.md            ← Reporte de optimización
```

---

## Archivos Importantes

### `vercel.json`
Configura cómo Vercel despliega tu sitio:
- Especifica la página principal
- Configura caché
- Añade encabezados de seguridad

### `index-conversion-optimized.html`
Tu página principal con todas las optimizaciones de conversión.

### `.gitignore`
Especifica qué archivos NO subir a GitHub (logs, node_modules, etc.)

---

## Verificación Post-Despliegue

Después de desplegar, verifica que todo funciona:

1. **Velocidad:** https://pagespeed.web.dev
   - Objetivo: Performance > 90

2. **Seguridad:** https://www.ssllabs.com/ssltest/
   - Objetivo: A+ rating

3. **Funcionalidad:**
   - Prueba agregar productos al carrito
   - Completa el formulario
   - Verifica validaciones

4. **Responsividad:**
   - Abre en móvil
   - Abre en tablet
   - Abre en computadora

---

## Solución de Problemas

### Problema: "Página no encontrada"
**Solución:** Verifica que `index-conversion-optimized.html` está en la raíz del proyecto.

### Problema: "Las imágenes no se cargan"
**Solución:** Verifica que la carpeta `images/optimized/` está en GitHub.

### Problema: "El formulario no funciona"
**Solución:** Verifica que `js/script.min.js` está en la carpeta `js/`.

### Problema: "Dominio personalizado no funciona"
**Solución:** Espera 24-48 horas para que los DNS se propaguen.

---

## Monitoreo y Mantenimiento

### Estadísticas de Vercel
- Visitas por día
- Tiempo de respuesta
- Errores 4xx/5xx
- Ancho de banda usado

### Mejoras Futuras
1. Integrar pasarela de pago (Stripe, PayPal)
2. Configurar email recovery
3. Añadir chat en vivo
4. Implementar analytics avanzado

---

## Costos

| Servicio | Costo | Notas |
|----------|-------|-------|
| Vercel | Gratuito | Para sitios estáticos |
| GitHub | Gratuito | Repositorios públicos |
| Dominio | $10-15/año | Opcional (puedes usar vercel.app) |
| SSL | Gratuito | Incluido en Vercel |

**Costo Total Mensual: $0 (o $1-2 si usas dominio personalizado)**

---

## Próximos Pasos

1. **Hoy:** Crea cuenta en GitHub y Vercel
2. **Mañana:** Sube el código y despliega
3. **Esta semana:** Configura dominio personalizado
4. **Próxima semana:** Integra pasarela de pago
5. **Mes 2:** Implementa email recovery

---

## Recursos Útiles

- **Documentación de Vercel:** https://vercel.com/docs
- **Documentación de GitHub:** https://docs.github.com
- **Guía de Git:** https://git-scm.com/book/es/v2
- **Vercel CLI:** https://vercel.com/docs/cli

---

## Soporte

Si tienes problemas:

1. Revisa la documentación de Vercel
2. Consulta los logs en el dashboard de Vercel
3. Abre un issue en GitHub
4. Contacta al soporte de Vercel (para planes pagos)

---

## Conclusión

¡Felicidades! Tu landing page está desplegada y disponible para el mundo. Ahora puedes:

- ✅ Compartir el enlace con clientes
- ✅ Monitorear el tráfico
- ✅ Hacer cambios en tiempo real
- ✅ Escalar sin límites

**¡Tu negocio de vinos artesanales está online!**

---

**Última actualización:** Octubre 19, 2024

