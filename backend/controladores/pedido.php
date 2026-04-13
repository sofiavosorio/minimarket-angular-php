<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");

require_once("../modelos/conexion.php");
require_once("../modelos/pedido.php");

$control = $_GET['control'];

$pedido = new Pedido($conexion);

switch ($control) {
    case 'consulta':
        $vec = $pedido->consulta();
        break;
    case 'insertar':
        $json = file_get_contents('php://input');
        $params = json_decode($json);

        if ($params) {
            $texto_arreglo = serialize($params->productos);
            $params->productos = $texto_arreglo;
            $vec = $pedido->insertar($params);
        } else {
            $vec = ['resultado' => 'error', 'mensaje' => 'Datos vacíos o inválidos'];
        }
        break;
    case 'productos':
        break;
}

$datosj = json_encode($vec);
header('Content-Type: application/json');
echo $datosj;


?>