<?php

class compras
{

    public function __construct($conexion)
    {
        $this->conexion = $conexion;
    }

    public function consultar()
    {
        $sql = " SELECT c.*, p.nombre AS proveedor FROM compras c INNER JOIN proveedor p ON c.id_proveedor = p.id_proveedor ORDER BY c.fecha DESC";
        $res = mysqli_query($this->conexion, $sql) or die("no encontrado");

        $vec = [];
        while ($row = mysqli_fetch_array($res)) {
            $vec[] = $row;
        }
        return $vec;
    }

    public function eliminar($id)
    {
        $sql = "DELETE FROM compras WHERE id_compra = $id";
        mysqli_query($this->conexion, $sql) or die("no eliminado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "eliminado";
        return $vec;
    }

    public function insertar($params)
    {
        $sql = "INSERT INTO compras(fecha, total, id_proveedor) VALUES('$params->fecha', $params->total, $params->id_proveedor)";
        mysqli_query($this->conexion, $sql) or die("no insertado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "insertado";
        return $vec;
    }

    public function editar($id, $params)
    {
        $sql = "UPDATE compras SET fecha='$params->fecha', total=$params->total, id_proveedor=$params->id_proveedor WHERE id_compra=$id";
        mysqli_query($this->conexion, $sql) or die("no editado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "editado";
        return $vec;
    }
}
?>