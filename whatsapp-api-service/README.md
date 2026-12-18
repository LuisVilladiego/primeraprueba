# WhatsApp Business API Service

Servicio de API para WhatsApp Business Cloud API, basado en el [curso de Platzi](https://platzi.com/whatsapp-api).

## Características

- Recibir y procesar mensajes de WhatsApp
- Enviar mensajes de texto, imágenes, audio, video y documentos
- Enviar botones interactivos
- Enviar ubicaciones y contactos
- Integración con OpenAI para respuestas inteligentes
- Integración con Google Sheets para almacenar datos

## Requisitos Previos

1. **Cuenta de Meta for Developers**
2. **Aplicación de WhatsApp Business** configurada
3. **Número de teléfono** verificado en WhatsApp Business
4. **URL pública con HTTPS** para el webhook (puedes usar ngrok para desarrollo)

## Configuración Paso a Paso

### 1. Crear una Aplicación en Meta for Developers

1. Ve a [Meta for Developers](https://developers.facebook.com/)
2. Inicia sesión o crea una cuenta
3. Ve a "Mis Apps" → "Crear aplicación"
4. Selecciona "Empresa" como tipo de aplicación
5. Completa los detalles de la aplicación

### 2. Configurar WhatsApp Business

1. En tu aplicación, ve a "Agregar productos"
2. Encuentra "WhatsApp" y haz clic en "Configurar"
3. Sigue el asistente de configuración
4. Obtendrás:
   - **Phone Number ID**: El ID de tu número de WhatsApp Business
   - **WhatsApp Business Account ID**: El ID de tu cuenta
   - **Access Token**: Token temporal de acceso (válido 24h)

### 3. Generar un Token de Acceso Permanente

1. En la consola de tu app, ve a "Configuración de la aplicación" → "Básica"
2. Copia el "ID de la aplicación" y el "Secreto de la aplicación"
3. Ve a "WhatsApp" → "API Setup"
4. Genera un token permanente del sistema:
   - Ve a tu Business Manager
   - Configuración del negocio → Usuarios → Usuarios del sistema
   - Crea un usuario del sistema con permisos de WhatsApp
   - Genera un token con los permisos: `whatsapp_business_messaging`, `whatsapp_business_management`

### 4. Configurar Variables de Entorno

Edita el archivo `.env`:

```env
WEBHOOK_VERIFY_TOKEN=un_token_secreto_que_tu_elijas
API_TOKEN=tu_access_token_de_whatsapp
BUSINESS_PHONE=tu_phone_number_id
API_VERSION=v21.0
BASE_URL=https://graph.facebook.com
PORT=3000
OPENAI_API_KEY=tu_api_key_de_openai
```

### 5. Configurar el Webhook

#### Desarrollo Local (con ngrok)

1. Instala [ngrok](https://ngrok.com/download)
2. Inicia tu servidor: `npm run dev`
3. En otra terminal: `ngrok http 3000`
4. Copia la URL HTTPS de ngrok (ej: `https://abc123.ngrok.io`)

#### Configurar en Meta

1. En tu aplicación de Meta, ve a "WhatsApp" → "Configuración"
2. En "Webhooks", haz clic en "Editar"
3. Configura:
   - **URL del callback**: `https://tu-url/webhook`
   - **Token de verificación**: El mismo que pusiste en `WEBHOOK_VERIFY_TOKEN`
4. Haz clic en "Verificar y guardar"
5. Suscríbete a los campos: `messages`, `messaging_postbacks`

## Instalación

```bash
# Instalar dependencias
npm install

# Iniciar en desarrollo
npm run dev

# Iniciar en producción
npm start
```

## Estructura del Proyecto

```
├── src/
│   ├── config/
│   │   └── env.js           # Variables de entorno
│   ├── controllers/
│   │   └── webhookController.js  # Controlador de webhooks
│   ├── routes/
│   │   └── webhookRoutes.js      # Rutas del webhook
│   ├── services/
│   │   ├── whatsappService.js    # Servicio para enviar mensajes
│   │   ├── messageHandler.js     # Lógica de manejo de mensajes
│   │   ├── openAiService.js      # Integración con OpenAI
│   │   ├── googleSheetsService.js # Integración con Google Sheets
│   │   └── httpRequest/
│   │       └── sendToWhatsApp.js # Cliente HTTP para WhatsApp API
│   └── app.js               # Punto de entrada principal
├── .env                     # Variables de entorno (no commitear)
├── .env-example             # Ejemplo de variables
└── package.json
```

## API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/webhook` | Verificación del webhook de Meta |
| POST | `/webhook` | Recibe mensajes entrantes de WhatsApp |
| GET | `/` | Health check del servidor |

## Personalización

### Modificar las Respuestas del Bot

Edita `src/services/messageHandler.js` para:

- Cambiar los saludos reconocidos
- Modificar el menú de opciones
- Agregar nuevos flujos de conversación
- Personalizar el asistente de OpenAI

### Cambiar el Prompt de OpenAI

Edita `src/services/openAiService.js` y modifica el contenido del mensaje `system`:

```javascript
messages: [
  { 
    role: 'system', 
    content: 'Tu nuevo prompt personalizado aquí...'
  },
  { role: 'user', content: message }
]
```

## Despliegue en Producción

Opciones recomendadas:

1. **Vercel** - Para serverless functions
2. **Railway** - Deploy rápido con URL pública
3. **Heroku** - Fácil configuración
4. **DigitalOcean App Platform** - Buena relación calidad/precio
5. **AWS EC2/Lambda** - Mayor control

Recuerda:
- Usa HTTPS obligatoriamente
- Configura las variables de entorno en tu plataforma
- Actualiza la URL del webhook en Meta

## Solución de Problemas

### El webhook no se verifica

- Asegúrate de que `WEBHOOK_VERIFY_TOKEN` coincida exactamente
- Verifica que tu servidor esté accesible desde Internet
- Revisa los logs del servidor para ver el token recibido

### No recibo mensajes

- Verifica que estés suscrito a los campos `messages` en el webhook
- Asegúrate de que el número de prueba esté agregado como tester
- Revisa que `BUSINESS_PHONE` sea el Phone Number ID correcto

### Error de autenticación

- Verifica que `API_TOKEN` sea válido y no haya expirado
- Para tokens temporales, genera uno nuevo cada 24 horas
- Usa un token permanente del sistema para producción

## Recursos

- [Documentación oficial de WhatsApp Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api)
- [Webhooks de WhatsApp](https://developers.facebook.com/docs/whatsapp/cloud-api/webhooks)
- [Curso de Platzi WhatsApp API](https://platzi.com/whatsapp-api)
