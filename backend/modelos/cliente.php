<?php

class cliente
{

    public function __construct($conexion)
    {
        $this->conexion = $conexion;
    }

    public function consultar()
    {
        $sql = " SELECT c.*, ci.nombre AS ciudad FROM cliente c INNER JOIN ciudad ci ON c.id_ciudad = ci.id_ciudad ORDER BY c.nombre";
        $res = mysqli_query($this->conexion, $sql) or die("no encontrado");

        $vec = [];
        while ($row = mysqli_fetch_array($res)) {
            $vec[] = $row;
        }
        return $vec;
    }

    public function ccliente($id)
    {
        $id = (int)$id;
        $sql = " SELECT c.*, ci.nombre AS ciudad FROM cliente c INNER JOIN ciudad ci ON c.id_ciudad = ci.id_ciudad WHERE c.id_cliente = $id";
        $res = mysqli_query($this->conexion, $sql) or die("no encontrado");

        $vec = [];
        while ($row = mysqli_fetch_array($res)) {
            $vec[] = $row;
        }
        return $vec;
    }



    public function eliminar($id)
    {
        $sql = "DELETE FROM cliente WHERE id_cliente = $id";
        mysqli_query($this->conexion,$sql) or die("no eliminado");
       
        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "eliminado";
        return $vec;
    }

    public function insertar($params)
    {
        $sql = "INSERT INTO cliente(nombre, apellido, telefono, correo, id_ciudad) VALUES('$params->nombre', '$params->apellido', '$params->telefono', '$params->correo', $params->id_ciudad)";
        mysqli_query($this->conexion,$sql) or die("no insertado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "insertado";
        return $vec;
    }

    public function editar($id, $params)
    {
        $sql = "UPDATE cliente SET nombre='$params->nombre', apellido='$params->apellido', telefono='$params->telefono', correo='$params->correo', id_ciudad=$params->id_ciudad WHERE id_cliente=$id";
        mysqli_query($this->conexion,$sql) or die("no editado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "editado";
        return $vec;
    }
}
?>
