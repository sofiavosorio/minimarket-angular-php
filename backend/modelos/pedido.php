<?php

class Pedido
{
    //atributo
    public $conexion;

    //metodo constructor
    public function __construct($conexion)
    {
        $this->conexion = $conexion;
    }

    //metodos
    public function consulta()
    {
        $sql = " SELECT v.*, CONCAT(c.nombre, ' ', c.apellido) AS cliente, u.nombre AS usuario FROM ventas v INNER JOIN cliente c ON v.id_cliente = c.id_cliente INNER JOIN usuario u ON v.id_usuario = u.id_usuario ORDER BY v.fecha DESC";
        $res = mysqli_query($this->conexion, $sql) or die("no encontrado");

        $vec = [];
        if ($res) {
            while ($row = mysqli_fetch_assoc($res)) {
                if (!empty($row['productos']) && strpos($row['productos'], 'a:') === 0) {
                    $row['productos'] = unserialize($row['productos']);
                }
                $vec[] = $row;
            }
        }
        return $vec;
    }

    public function insertar($params)
    {
        // Se cambió el nombre de las columnas en la DB para que coincidan con la tabla ventas: fo_cliente -> id_cliente y fo_vendedor -> id_usuario
        $ins = "INSERT INTO ventas(fecha, id_cliente, productos, subtotal, total, id_usuario)
                VALUES('$params->fecha', $params->fo_cliente, '$params->productos', $params->subtotal, $params->total,
                $params->fo_vendedor)";
        mysqli_query($this->conexion, $ins) or die(mysqli_error($this->conexion));
        $vec = [];
        $vec['resultado'] = "OK";
        $vec['mensaje'] = "La venta ha sido guardada";
        return $vec;
    }

    public function consultap($id)
    {
    }

}

?>