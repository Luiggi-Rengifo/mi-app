#!/bin/bash
curl -sS -X POST http://localhost:8081/usuarios.php \
  -H "Content-Type: application/json" \
  -d '{"nombre":"bash","correo":"bash@bash.com"}'
echo