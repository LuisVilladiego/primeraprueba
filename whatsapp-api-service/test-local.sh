#!/bin/bash

# =====================================================
# Script de prueba local para WhatsApp API
# =====================================================

echo "🧪 Probando WhatsApp API Service"
echo "================================"
echo ""

# Test 1: Health check
echo "1️⃣ Verificando que el servidor está activo..."
RESPONSE=$(curl -s http://localhost:3000/)
if [[ $RESPONSE == *"Nothing to see here"* ]]; then
    echo "   ✅ Servidor activo"
else
    echo "   ❌ Servidor no responde"
    exit 1
fi
echo ""

# Test 2: Webhook verification
echo "2️⃣ Probando verificación del webhook..."
TOKEN=$(grep WEBHOOK_VERIFY_TOKEN .env | cut -d '=' -f2)
CHALLENGE="test_challenge_123"
RESPONSE=$(curl -s "http://localhost:3000/webhook?hub.mode=subscribe&hub.verify_token=$TOKEN&hub.challenge=$CHALLENGE")
if [[ $RESPONSE == "$CHALLENGE" ]]; then
    echo "   ✅ Verificación de webhook funciona"
    echo "   📝 Token configurado: $TOKEN"
else
    echo "   ❌ Verificación falló"
fi
echo ""

# Test 3: Simular mensaje entrante
echo "3️⃣ Simulando mensaje entrante 'hola'..."
RESPONSE=$(curl -s -w "%{http_code}" -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "object": "whatsapp_business_account",
    "entry": [{
      "changes": [{
        "value": {
          "messaging_product": "whatsapp",
          "metadata": {
            "display_phone_number": "15551234567",
            "phone_number_id": "123456789"
          },
          "contacts": [{
            "profile": { "name": "Usuario Prueba" },
            "wa_id": "573001234567"
          }],
          "messages": [{
            "from": "573001234567",
            "id": "wamid.test123",
            "timestamp": "1701234567",
            "type": "text",
            "text": { "body": "hola" }
          }]
        }
      }]
    }]
  }')

HTTP_CODE="${RESPONSE: -3}"
if [[ $HTTP_CODE == "200" ]]; then
    echo "   ✅ Mensaje procesado (HTTP 200)"
    echo "   ⚠️  Nota: Verás errores 401 en logs porque no hay token real de Meta"
else
    echo "   ❌ Error procesando mensaje (HTTP $HTTP_CODE)"
fi
echo ""

# Test 4: Simular botón interactivo
echo "4️⃣ Simulando respuesta de botón interactivo..."
RESPONSE=$(curl -s -w "%{http_code}" -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "object": "whatsapp_business_account",
    "entry": [{
      "changes": [{
        "value": {
          "messaging_product": "whatsapp",
          "contacts": [{
            "profile": { "name": "Usuario Prueba" },
            "wa_id": "573001234567"
          }],
          "messages": [{
            "from": "573001234567",
            "id": "wamid.test456",
            "timestamp": "1701234568",
            "type": "interactive",
            "interactive": {
              "type": "button_reply",
              "button_reply": {
                "id": "option_3",
                "title": "Ubicación"
              }
            }
          }]
        }
      }]
    }]
  }')

HTTP_CODE="${RESPONSE: -3}"
if [[ $HTTP_CODE == "200" ]]; then
    echo "   ✅ Botón interactivo procesado (HTTP 200)"
else
    echo "   ❌ Error procesando botón (HTTP $HTTP_CODE)"
fi
echo ""

echo "================================"
echo "✅ Pruebas locales completadas"
echo ""
echo "📋 Próximos pasos para pruebas reales:"
echo "   1. Obtén credenciales de Meta for Developers"
echo "   2. Configura el archivo .env con tus credenciales"
echo "   3. Expón el servidor con ngrok u otro túnel"
echo "   4. Configura el webhook en Meta"
echo ""
