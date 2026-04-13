<?php

class proveedor
{

    public function __construct($conexion)
    {
        $this->conexion = $conexion;
    }

    public function consultar()
    {
        $sql = " SELECT * FROM proveedor ORDER BY nombre";
        $res = mysqli_query($this->conexion, $sql) or die("no encontrado");

        $vec = [];
        while ($row = mysqli_fetch_array($res)) {
            $vec[] = $row;
        }
        return $vec;
    }

    public function eliminar($id)
    {
        $sql = "DELETE FROM proveedor WHERE id_proveedor = $id";
        mysqli_query($this->conexion,$sql) or die("no eliminado");
       
        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "eliminado";
        return $vec;
    }

    public function insertar($params)
    {
        $sql = "INSERT INTO proveedor(nombre, telefono, correo) VALUES('$params->nombre', '$params->telefono', '$params->correo')";
        mysqli_query($this->conexion,$sql) or die("no insertado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "insertado";
        return $vec;
    }

    public function editar($id, $params)
    {
        $sql = "UPDATE proveedor SET nombre='$params->nombre', telefono='$params->telefono', correo='$params->correo' WHERE id_proveedor=$id";
        mysqli_query($this->conexion,$sql) or die("no editado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "editado";
        return $vec;
    }
}
?>
