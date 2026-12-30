<?php
new PDO("mysql:host=mariadb;dbname=mi_app", "root", getenv("DB_PASSWORD"));
echo "PHP conectado a MariaDB";
