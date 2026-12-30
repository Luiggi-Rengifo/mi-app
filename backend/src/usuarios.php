<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=utf-8");

function responder($datos, $codigo = 200) {
    http_response_code($codigo);
    echo json_encode($datos);
    exit;
}

$metodo = $_SERVER["REQUEST_METHOD"];
if ($metodo === "OPTIONS") responder(null, 204);

try {
    $db = new PDO("mysql:host=mariadb;dbname=mi_app;charset=utf8mb4", "root", getenv("DB_PASSWORD"));
    $id = (int)($_GET["id"] ?? 0);
    $datos = json_decode(file_get_contents("php://input"), true);

    if ($metodo === "GET") {
        responder($db->query("SELECT * FROM usuarios ORDER BY id")->fetchAll(PDO::FETCH_ASSOC));
    }

    if ($metodo === "DELETE") {
        $sql = $db->prepare("DELETE FROM usuarios WHERE id = ?");
        $sql->execute([$id]);
        responder(["mensaje" => "Usuario eliminado"]);
    }

    if ($metodo === "POST" || $metodo === "PUT") {
        $nombre = trim($datos["nombre"] ?? "");
        $correo = trim($datos["correo"] ?? "");
        if ($nombre === "" || $correo === "") responder(["error" => "Faltan datos"], 400);

        if ($metodo === "POST") {
            $db->prepare("INSERT INTO usuarios (nombre, correo) VALUES (?, ?)")->execute([$nombre, $correo]);
            responder(["mensaje" => "Usuario registrado"], 201);
        }
        $db->prepare("UPDATE usuarios SET nombre = ?, correo = ? WHERE id = ?")->execute([$nombre, $correo, $id]);
        responder(["mensaje" => "Usuario actualizado"]);
    }

    responder(["error" => "Método no permitido"], 405);
} catch (PDOException $e) {
    if ($e->getCode() === "23000") responder(["error" => "El correo ya existe"], 409);
    responder(["error" => "Error en la base de datos"], 500);
}