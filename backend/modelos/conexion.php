<?php

$servidor= "localhost";
$usuario= "root";
$clave="";
$bd="minimarket";

$conexion = mysqli_connect($servidor,$usuario,$clave) or die ("error de conexion");
mysqli_select_db($conexion,$bd) or die ("error de base de datos");
mysqli_set_charset($conexion,"utf8");
?>