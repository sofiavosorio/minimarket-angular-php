<?php

class Login
{
    //atributo
    public $conexion;

    //metodo constructor
    public function __construct($conexion)
    {
        $this->conexion = $conexion;
    }

    //metodos
    public function consulta($usuario, $contrasena)
    {
        // La columna en BD se llama contrasena (se eliminó la ñ previamente).
        $con = "SELECT * FROM usuario WHERE usuario='$usuario' AND contrasena='$contrasena'";
        $res = mysqli_query($this->conexion, $con);
        $vec = [];

        while ($row = mysqli_fetch_array($res)) {
            $vec[] = $row;
        }

        if ($vec == []) {
            $vec[0] = array("validar" => "no valida");
        } else {
            $vec[0]['validar'] = "valida";
        }

        return $vec;
    }

}