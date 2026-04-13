<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");

require_once("../modelos/conexion.php");
require_once("../modelos/login.php");


$usuario = $_GET['usuario'] ?? '';
$contrasena = $_GET['contrasena'] ?? '';

$login = new Login($conexion);

$vec = $login->consulta($usuario, $contrasena);

$datosj = json_encode($vec);
echo $datosj;
header('Content-Type: application/json');

?>