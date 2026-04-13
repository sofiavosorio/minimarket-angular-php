<?php

class usuario
{

    public function __construct($conexion)
    {
        $this->conexion = $conexion;
    }

    public function consultar()
    {
        $sql = " SELECT * FROM usuario ORDER BY nombre";
        $res = mysqli_query($this->conexion, $sql) or die("no encontrado");

        $vec = [];
        while ($row = mysqli_fetch_array($res)) {
            $vec[] = $row;
        }
        return $vec;
    }

    public function eliminar($id)
    {
        $sql = "DELETE FROM usuario WHERE id_usuario = $id";
        mysqli_query($this->conexion,$sql) or die("no eliminado");
       
        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "eliminado";
        return $vec;
    }

    public function insertar($params)
    {
        $sql = "INSERT INTO usuario(nombre, usuario, contrasena) VALUES('$params->nombre', '$params->usuario', '$params->contrasena')";
        mysqli_query($this->conexion,$sql) or die("no insertado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "insertado";
        return $vec;
    }

    public function editar($id, $params)
    {
        $sql = "UPDATE usuario SET nombre='$params->nombre', usuario='$params->usuario', contrasena='$params->contrasena' WHERE id_usuario=$id";
        mysqli_query($this->conexion,$sql) or die("no editado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "editado";
        return $vec;
    }
}
?>
