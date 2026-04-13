<?php

class producto
{

    public function __construct($conexion)
    {
        $this->conexion = $conexion;
    }

    public function consultar()
    {
        $sql = " SELECT p.*, c.nombre AS categoria, pr.nombre AS proveedor FROM producto p INNER JOIN categoria c ON p.id_categoria = c.id_categoria INNER JOIN proveedor pr ON p.id_proveedor = pr.id_proveedor ORDER BY p.nombre";
        $res = mysqli_query($this->conexion, $sql) or die("no encontrado");

        $vec = [];
        while ($row = mysqli_fetch_array($res)) {
            $vec[] = $row;
        }
        return $vec;
    }

    public function eliminar($id)
    {
        $sql = "DELETE FROM producto WHERE id_producto = $id";
        mysqli_query($this->conexion,$sql) or die("no eliminado");
       
        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "eliminado";
        return $vec;
    }

    public function insertar($params)
    {
        $sql = "INSERT INTO producto(nombre, precio, stock, id_categoria, id_proveedor) VALUES('$params->nombre', $params->precio, $params->stock, $params->id_categoria, $params->id_proveedor)";
        mysqli_query($this->conexion,$sql) or die("no insertado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "insertado";
        return $vec;
    }

    public function editar($id, $params)
    {
        $sql = "UPDATE producto SET nombre='$params->nombre', precio=$params->precio, stock=$params->stock, id_categoria=$params->id_categoria, id_proveedor=$params->id_proveedor WHERE id_producto=$id";
        mysqli_query($this->conexion,$sql) or die("no editado");

        $vec = [];
        $vec['resultado'] = "ok";
        $vec["mensaje"] = "editado";
        return $vec;
    }
}
?>
