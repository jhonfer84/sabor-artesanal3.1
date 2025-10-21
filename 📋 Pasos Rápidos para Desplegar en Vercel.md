# 📋 Pasos Rápidos para Desplegar en Vercel

## ⏱️ Tiempo Total: 15 minutos

---

## PASO 1: Crear Cuenta en GitHub (5 minutos)

1. Abre https://github.com/signup
2. Completa el formulario:
   - Username: `saborartesanal` (o tu preferencia)
   - Email: `info@saborartesanal.com` (o tu email)
   - Password: Contraseña segura
3. Verifica tu email
4. ¡Listo! Ya tienes cuenta en GitHub

---

## PASO 2: Crear Repositorio en GitHub (2 minutos)

1. Abre https://github.com/new
2. Rellena los datos:
   - **Repository name:** `saborartesanal`
   - **Description:** `Landing page de vinos artesanales`
   - **Public:** Selecciona "Public"
3. Haz clic en "Create repository"
4. Copia la URL que aparece (algo como: `https://github.com/TU_USUARIO/saborartesanal.git`)

---

## PASO 3: Subir Código a GitHub (3 minutos)

Abre tu terminal y ejecuta estos comandos:

```bash
# Navega a la carpeta del proyecto
cd /home/ubuntu/saborartesanal

# Configura el repositorio remoto (reemplaza TU_USUARIO)
git remote add origin https://github.com/TU_USUARIO/saborartesanal.git

# Sube el código a GitHub
git branch -M main
git push -u origin main
```

**Nota:** Te pedirá tu usuario y contraseña de GitHub. Introdúcelos.

---

## PASO 4: Crear Cuenta en Vercel (3 minutos)

1. Abre https://vercel.com/signup
2. Haz clic en "Continue with GitHub"
3. Autoriza Vercel para acceder a GitHub
4. Completa el formulario de registro
5. ¡Listo! Ya tienes cuenta en Vercel

---

## PASO 5: Desplegar en Vercel (2 minutos)

1. En el dashboard de Vercel, haz clic en "Add New..." → "Project"
2. Selecciona el repositorio `saborartesanal`
3. Haz clic en "Import"
4. Vercel configurará automáticamente el proyecto
5. Espera a que termine el despliegue (1-2 minutos)
6. ¡Listo! Tu sitio está en vivo

---

## PASO 6: Obtener tu URL

Después del despliegue, Vercel te dará una URL como:
```
https://saborartesanal.vercel.app
```

**Esta es tu URL permanente.** Puedes compartirla con clientes.

---

## PASO 7: Configurar Dominio Personalizado (Opcional)

Si tienes `www.saborartesanal.com`:

1. En Vercel, ve a tu proyecto
2. Settings → Domains
3. Añade `saborartesanal.com` y `www.saborartesanal.com`
4. Sigue las instrucciones para actualizar DNS en tu registrador
5. Espera 24-48 horas

---

## ✅ ¡Listo!

Tu sitio está desplegado permanentemente. Ahora:

- ✅ Puedes compartir el enlace con clientes
- ✅ El sitio está disponible 24/7
- ✅ Los cambios se despliegan automáticamente
- ✅ Tienes HTTPS seguro
- ✅ Carga rápidamente en todo el mundo

---

## 🔄 Hacer Cambios Futuros

Para actualizar tu sitio:

```bash
# 1. Edita los archivos localmente
# 2. Sube los cambios a GitHub
git add .
git commit -m "Descripción del cambio"
git push origin main

# 3. Vercel desplegará automáticamente
# ¡Sin hacer nada más!
```

---

## 📊 Monitorear tu Sitio

En el dashboard de Vercel puedes ver:
- Visitantes por día
- Tiempo de respuesta
- Errores
- Despliegues anteriores

---

## 🆘 Problemas Comunes

### "Git no está instalado"
```bash
# En Ubuntu/Debian:
sudo apt-get install git

# En Mac:
brew install git
```

### "Permiso denegado en GitHub"
- Verifica tu usuario y contraseña
- Usa un token de acceso personal en lugar de contraseña

### "Las imágenes no se cargan"
- Verifica que la carpeta `images/optimized/` está en GitHub
- Usa rutas relativas (no absolutas)

---

## 📞 Soporte

- **Documentación de Vercel:** https://vercel.com/docs
- **Documentación de GitHub:** https://docs.github.com
- **Chat de Vercel:** En el dashboard

---

## 🎉 ¡Felicidades!

Tu landing page está en vivo y disponible para el mundo.

**Próximos pasos:**
1. Prueba el sitio en tu teléfono
2. Comparte el enlace con amigos
3. Monitorea el tráfico
4. Implementa las estrategias de conversión
5. ¡Vende más vinos!

---

**¿Necesitas ayuda? Revisa DEPLOYMENT-GUIDE.md para más detalles.**

