# mi-app

CRUD de usuarios con una API REST en PHP, un frontend en React y base de datos MariaDB, todo en Docker Compose.

## Tecnologías
- PHP 8.4 + Apache
- React (Vite) con Node.js 24
- MariaDB 11.4
- Docker Compose y Bash

## Estructura
- `backend/`: API REST en PHP
- `frontend/`: aplicación React
- `bash/`: scripts de automatización
- `docker-compose.yml`: definición de los tres servicios

## Instalación
Requiere Git, Docker y Docker Compose.

```bash
git clone https://github.com/Luiggi-Rengifo/mi-app.git
cd mi-app
echo "DB_PASSWORD=tu_clave" > .env
sudo docker compose up -d --build
bash bash/crear_tabla.sh
```

La primera ejecución puede tardar unos minutos. Si el último script no conecta, espera unos segundos y repítelo.

## Acceso
- Frontend: `http://IP_DEL_SERVIDOR:5173`
- API: `http://IP_DEL_SERVIDOR:8081/usuarios.php`

## API usuarios

| Método | URL | Acción |
|---|---|---|
| GET | `/usuarios.php` | Listar |
| POST | `/usuarios.php` | Registrar |
| PUT | `/usuarios.php?id=1` | Actualizar |
| DELETE | `/usuarios.php?id=1` | Eliminar |

POST y PUT reciben JSON:

```json
{ "nombre": "us1", "correo": "us1@test.com" }
```

## Scripts

| Script | Función |
|---|---|
| `bash/crear_tabla.sh` | Crea la tabla `usuarios` |
| `bash/agregar_usuario.sh` | Registra el usuario `bash` |
| `bash/limpiar_usuarios.sh` | Elimina todos los usuarios |

## Autor
Luiggi Rengifo