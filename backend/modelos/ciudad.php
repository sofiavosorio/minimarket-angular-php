<?php

class ciudad
{

    public function __construct($conexion)
    {

        $this->conexion = $conexion;
    }

    public function consultar()
    {

        $sql = " SELECT * FROM  ciudad ORDER BY  nombre";
        $res = mysqli_query($this->conexion, $sql) or die("no encontrado");

        $vec = [];
        while ($row = mysqli_fetch_array($res)) {

            $vec[] = $row;
        }
        return $vec;
    }


    public function eliminar($id)
    {

        $sql = "DELETE FROM ciudad WHERE  id_ciudad = $id";
        mysqli_query($this->conexion, $sql) or die("no eliminado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "eliminado";
        return $vec;
    }

    public function insertar($params)
    {

        $sql = "INSERT INTO  ciudad(nombre) VALUES('$params->nombre')";
        mysqli_query($this->conexion, $sql) or die("no insertado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "insertado";
        return $vec;
    }

    public function editar($id, $params)
    {
        $sql = "UPDATE ciudad SET nombre='$params->nombre' WHERE id_ciudad=$id";
        mysqli_query($this->conexion, $sql) or die("no editado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "editado";
        return $vec;
    }

}




?>