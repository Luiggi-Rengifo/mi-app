#!/bin/bash
cd "$(dirname "$0")/.."

read -p "¿Borrar TODOS los usuarios? (s/n): " respuesta
if [ "$respuesta" != "s" ]; then
  echo "Cancelado"
  exit 0
fi

sudo docker compose exec -T mariadb sh -c 'mariadb -uroot -p"$MARIADB_ROOT_PASSWORD" mi_app -e "TRUNCATE TABLE usuarios;"' \
  && echo "Usuarios eliminados"