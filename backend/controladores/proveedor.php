<?php
header('Access-Control-Allow-Origin: *');
header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");

require_once('../modelos/conexion.php');
require_once('../modelos/proveedor.php');

$control = $_GET['control'];
$proveedor = new Proveedor($conexion);

$vec = [];

switch ($control) {
    case 'consulta':
        $vec = $proveedor->consultar();
        break;

    case 'insertar':
        $json = file_get_contents('php://input');
        $params = json_decode($json);

        $vec = $proveedor->insertar($params);
        break;

    case 'editar':
        $json = file_get_contents('php://input');
        $id = $_GET['id'];
        $params = json_decode($json);

        $vec = $proveedor->editar($id, $params);
        break;

    case 'eliminar':
        $id = $_GET['id'];

        $vec = $proveedor->eliminar($id);
        break;
}

header('Content-Type: application/json');
$datos = json_encode($vec);
echo $datos;

?>
