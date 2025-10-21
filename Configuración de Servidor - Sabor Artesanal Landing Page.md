# Configuración de Servidor - Sabor Artesanal Landing Page

## Configuración Inicial del Servidor

### Para Apache

1. **Copiar archivo .htaccess optimizado:**
```bash
cp .htaccess-optimized .htaccess
```

2. **Habilitar módulos necesarios:**
```bash
sudo a2enmod rewrite
sudo a2enmod deflate
sudo a2enmod expires
sudo a2enmod headers
sudo a2enmod http2
```

3. **Reiniciar Apache:**
```bash
sudo systemctl restart apache2
```

### Para Nginx

Agregar esta configuración a tu bloque server:

```nginx
server {
    listen 443 ssl http2;
    server_name www.saborartesanal.com;
    
    root /var/www/saborartesanal;
    index index.html;
    
    # SSL
    ssl_certificate /etc/ssl/certs/your-cert.crt;
    ssl_certificate_key /etc/ssl/private/your-key.key;
    
    # Compresión Gzip
    gzip on;
    gzip_types text/html text/css application/javascript;
    gzip_min_length 1000;
    
    # Caché del navegador
    location ~* \.(jpg|png|gif|css|js|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    location ~* \.html$ {
        expires 1w;
    }
    
    # Headers de seguridad
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    
    # Redirigir HTTP a HTTPS
    if ($scheme != "https") {
        return 301 https://$server_name$request_uri;
    }
    
    try_files $uri $uri/ /index.html;
}
```

## Certificado SSL/HTTPS

### Usar Let's Encrypt (Gratuito)

```bash
# Instalar Certbot
sudo apt-get install certbot python3-certbot-apache

# Obtener certificado
sudo certbot --apache -d www.saborartesanal.com

# Renovación automática
sudo systemctl enable certbot.timer
sudo systemctl start certbot.timer
```

## Verificación de Configuración

```bash
# Verificar HTTPS
curl -I https://www.saborartesanal.com

# Verificar compresión Gzip
curl -I -H "Accept-Encoding: gzip" https://www.saborartesanal.com

# Verificar caché
curl -I https://www.saborartesanal.com/images/optimized/vinodecafereal.png
```

## Optimizaciones Recomendadas

1. **CDN para imágenes** - Cloudflare, AWS CloudFront, Bunny CDN
2. **Monitoreo de rendimiento** - Google PageSpeed, GTmetrix
3. **Monitoreo de disponibilidad** - Uptime Robot
4. **APM** - New Relic, DataDog

---

Para más detalles, consulta `OPTIMIZATION-GUIDE.md`

