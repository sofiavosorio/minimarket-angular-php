<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");

require_once('../modelos/conexion.php');
require_once('../modelos/cliente.php');

$control = $_GET['control'];
$cliente = new Cliente($conexion);

$vec = [];

switch ($control) {
    case 'consulta':
        $vec = $cliente->consultar();
        break;

    case 'ccliente':
        $id = $_GET['id'];
        $vec = $cliente->ccliente($id);
        break;



    case 'insertar':
        $json = file_get_contents('php://input');
        $params = json_decode($json);

        $vec = $cliente->insertar($params);
        break;

    case 'editar':
        $json = file_get_contents('php://input');
        $id = $_GET['id'];
        $params = json_decode($json);

        $vec = $cliente->editar($id, $params);
        break;

    case 'eliminar':
        $id = $_GET['id'];

        $vec = $cliente->eliminar($id);
        break;
}

header('Content-Type: application/json');
$datos = json_encode($vec);
echo $datos;

?>
