<?php

class ventas
{

    public function __construct($conexion)
    {
        $this->conexion = $conexion;
    }

    public function consultar()
    {
        $sql = " SELECT v.*, CONCAT(c.nombre, ' ', c.apellido) AS cliente, u.nombre AS usuario FROM ventas v INNER JOIN cliente c ON v.id_cliente = c.id_cliente INNER JOIN usuario u ON v.id_usuario = u.id_usuario ORDER BY v.fecha DESC";
        $res = mysqli_query($this->conexion, $sql) or die("no encontrado");

        $vec = [];
        while ($row = mysqli_fetch_array($res)) {
            $vec[] = $row;
        }
        return $vec;
    }

    public function eliminar($id)
    {
        $sql = "DELETE FROM ventas WHERE id_venta = $id";
        mysqli_query($this->conexion,$sql) or die("no eliminado");
       
        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "eliminado";
        return $vec;
    }

    public function insertar($params)
    {
        $sql = "INSERT INTO ventas(fecha, total, id_cliente, id_usuario) VALUES('$params->fecha', $params->total, $params->id_cliente, $params->id_usuario)";
        mysqli_query($this->conexion,$sql) or die("no insertado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "insertado";
        return $vec;
    }

    public function editar($id, $params)
    {
        $sql = "UPDATE ventas SET fecha='$params->fecha', total=$params->total, id_cliente=$params->id_cliente, id_usuario=$params->id_usuario WHERE id_venta=$id";
        mysqli_query($this->conexion,$sql) or die("no editado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "editado";
        return $vec;
    }
}
?>
