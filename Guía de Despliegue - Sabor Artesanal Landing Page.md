# Guía de Despliegue - Sabor Artesanal Landing Page

## Requisitos Previos

- Servidor web (Apache, Nginx, etc.)
- Acceso FTP o SSH al servidor
- Dominio configurado (www.saborartesanal.com)
- Certificado SSL (HTTPS)

## Opción 1: Despliegue en Servidor Compartido

### Paso 1: Preparar los Archivos
1. Comprimir la carpeta `saborartesanal` en un archivo ZIP
2. Descargar el archivo ZIP

### Paso 2: Subir Archivos por FTP
1. Conectarse al servidor mediante FTP (FileZilla, WinSCP, etc.)
2. Navegar a la carpeta `public_html` o `www`
3. Subir todos los archivos de la landing page
4. Asegurar que los permisos sean correctos (644 para archivos, 755 para carpetas)

### Paso 3: Configurar el Dominio
1. Apuntar el dominio al servidor
2. Esperar a que se propague el DNS (puede tomar 24-48 horas)
3. Acceder a www.saborartesanal.com

### Paso 4: Activar HTTPS
1. Instalar un certificado SSL (Let's Encrypt es gratuito)
2. Redirigir HTTP a HTTPS en el archivo `.htaccess`:
```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

## Opción 2: Despliegue en Vercel (Recomendado)

Vercel es ideal para sitios estáticos y ofrece HTTPS automático.

### Paso 1: Crear Cuenta en Vercel
1. Ir a https://vercel.com
2. Registrarse con GitHub, GitLab o email

### Paso 2: Conectar Repositorio Git
1. Crear un repositorio en GitHub con los archivos de la landing page
2. En Vercel, hacer clic en "New Project"
3. Seleccionar el repositorio
4. Vercel detectará automáticamente que es un sitio estático
5. Hacer clic en "Deploy"

### Paso 3: Configurar Dominio Personalizado
1. En Vercel, ir a "Settings" → "Domains"
2. Agregar el dominio "www.saborartesanal.com"
3. Seguir las instrucciones para actualizar los registros DNS
4. El certificado SSL se configura automáticamente

## Opción 3: Despliegue en Netlify

Netlify también es excelente para sitios estáticos.

### Paso 1: Crear Cuenta en Netlify
1. Ir a https://netlify.com
2. Registrarse

### Paso 2: Desplegar
1. Hacer clic en "New site from Git"
2. Conectar repositorio GitHub
3. Seleccionar rama a desplegar
4. Hacer clic en "Deploy"

### Paso 3: Configurar Dominio
1. En Netlify, ir a "Domain settings"
2. Agregar dominio personalizado
3. Actualizar registros DNS según instrucciones

## Opción 4: Despliegue en AWS S3 + CloudFront

Para mayor escalabilidad y rendimiento.

### Paso 1: Crear Bucket S3
1. Ir a AWS S3
2. Crear nuevo bucket con nombre: `www.saborartesanal.com`
3. Habilitar "Static website hosting"
4. Subir todos los archivos de la landing page

### Paso 2: Configurar CloudFront
1. Crear distribución CloudFront
2. Apuntar al bucket S3
3. Habilitar HTTPS
4. Agregar dominio personalizado

### Paso 3: Configurar DNS
1. En Route 53, crear registros CNAME
2. Apuntar al dominio de CloudFront

## Configuración Post-Despliegue

### 1. Verificar HTTPS
```bash
curl -I https://www.saborartesanal.com
```
Debe mostrar "HTTP/2 200" o "HTTP/1.1 200"

### 2. Probar Funcionalidad
1. Abrir la página en navegador
2. Probar agregar productos al carrito
3. Completar formulario de compra
4. Verificar que se muestre modal de confirmación

### 3. Configurar Analytics
Agregar Google Analytics en el `<head>` de `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### 4. Configurar Formulario de Contacto
Para enviar pedidos por email, integrar con servicio como:
- **Formspree**: https://formspree.io
- **EmailJS**: https://www.emailjs.com
- **Zapier**: https://zapier.com

Ejemplo con Formspree:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  <!-- campos del formulario -->
</form>
```

### 5. Configurar Redirecciones
Crear archivo `.htaccess` para redirecciones útiles:
```apache
# Redirigir www a no-www (o viceversa)
RewriteCond %{HTTP_HOST} ^www\.(.*)$ [NC]
RewriteRule ^(.*)$ https://%1/$1 [R=301,L]

# Redirigir /index.html a /
RewriteCond %{REQUEST_FILENAME} -f
RewriteCond %{REQUEST_URI} /index\.html$ [NC]
RewriteRule ^(.*)index\.html$ /$1 [R=301,L]
```

## Monitoreo y Mantenimiento

### 1. Monitoreo de Uptime
Usar servicios como:
- Uptime Robot (https://uptimerobot.com)
- Pingdom (https://www.pingdom.com)

### 2. Copias de Seguridad
- Realizar copias de seguridad semanales
- Guardar en servicio en la nube (Google Drive, Dropbox, etc.)

### 3. Actualizaciones
- Mantener navegadores actualizados
- Revisar regularmente la página para errores
- Actualizar contenido según sea necesario

## Solución de Problemas

### Problema: La página no carga correctamente
**Solución**: 
1. Verificar que todos los archivos se subieron correctamente
2. Comprobar permisos de archivos (644 para archivos, 755 para carpetas)
3. Revisar la consola del navegador (F12) para errores

### Problema: Las imágenes no se muestran
**Solución**:
1. Verificar que la carpeta `images/` existe
2. Comprobar rutas relativas en HTML
3. Asegurar que los nombres de archivos sean correctos

### Problema: El carrito no funciona
**Solución**:
1. Abrir consola del navegador (F12)
2. Verificar que no hay errores de JavaScript
3. Comprobar que localStorage está habilitado en el navegador

### Problema: El formulario no se envía
**Solución**:
1. Verificar que todos los campos requeridos están completos
2. Revisar consola para errores de JavaScript
3. Si usa Formspree, verificar que el ID del formulario es correcto

## Mejoras Futuras

1. **Backend**: Crear API para procesar pedidos
2. **Base de Datos**: Almacenar pedidos en base de datos
3. **Email**: Enviar confirmaciones automáticas
4. **Pagos**: Integrar Stripe o PayPal
5. **Inventario**: Gestionar stock de productos
6. **Admin Panel**: Panel para administrar productos y pedidos
7. **Mobile App**: Aplicación móvil nativa

## Contacto de Soporte

Para problemas técnicos, contactar al equipo de desarrollo.

---

**Última Actualización**: Octubre 2024

