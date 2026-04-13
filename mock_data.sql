USE minimarket;

-- Limpiar tablas si se requiere evitar duplicados (opcional, pero asumo que partimos de cero)
-- Deshabilitar checks para truncar sin problemas
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE dpto;
TRUNCATE TABLE ciudad;
TRUNCATE TABLE categoria;
TRUNCATE TABLE proveedor;
TRUNCATE TABLE usuario;
TRUNCATE TABLE cliente;
TRUNCATE TABLE producto;
TRUNCATE TABLE compras;
TRUNCATE TABLE ventas;
SET FOREIGN_KEY_CHECKS = 1;

-- Insertar departamentos
INSERT INTO dpto (nombre) VALUES 
('Recursos Humanos'), 
('Ventas'), 
('Logística'), 
('Gerencia');

-- Insertar ciudades
INSERT INTO ciudad (nombre) VALUES 
('Bogotá'), 
('Medellín'), 
('Cali'), 
('Barranquilla');

-- Insertar categorias
INSERT INTO categoria (nombre, descripcion) VALUES 
('Lácteos', 'Productos derivados de la leche'),
('Carnes', 'Carnes rojas y blancas'),
('Bebidas', 'Bebidas gaseosas, jugos y aguas'),
('Aseo', 'Productos de limpieza para el hogar');

-- Insertar proveedores
INSERT INTO proveedor (nombre, telefono, correo) VALUES 
('Lacteos del Valle', '3101234567', 'contacto@lacteosvalle.com'),
('Carnes Premium', '3209876543', 'ventas@carnespremium.com'),
('Distribuidora de Bebidas', '3005554433', 'info@distribebidas.com'),
('Aseo Total', '3501112233', 'ventas@aseototal.com');

-- Insertar usuarios
INSERT INTO usuario (nombre, usuario, contraseña) VALUES 
('Administrador', 'admin', 'admin123'),
('Juan Perez', 'jperez', 'password123'),
('Maria Lopez', 'mlopez', 'clave456');

-- Insertar clientes
INSERT INTO cliente (nombre, apellido, telefono, correo, id_ciudad) VALUES 
('Carlos', 'Ramirez', '3012223344', 'carlos.ramirez@email.com', 1),
('Ana', 'Gomez', '3156667788', 'ana.gomez@email.com', 2),
('Luis', 'Martinez', '3189990011', 'luis.mtz@email.com', 3),
('Sofia', 'Castro', '3145558899', 'sofiacastro@email.com', 4);

-- Insertar productos
INSERT INTO producto (nombre, precio, stock, id_categoria, id_proveedor) VALUES 
('Leche Entera 1L', 3500.00, 50, 1, 1),
('Queso Campesino 500g', 8500.00, 30, 1, 1),
('Carne de Res 1kg', 25000.00, 20, 2, 2),
('Pechuga de Pollo 1kg', 15000.00, 25, 2, 2),
('Gaseosa Cola 2L', 5000.00, 100, 3, 3),
('Jugo de Naranja 1L', 4000.00, 40, 3, 3),
('Detergente 1kg', 7000.00, 60, 4, 4),
('Jabón de Baño x3', 4500.00, 80, 4, 4);

-- Insertar compras
INSERT INTO compras (fecha, total, id_proveedor) VALUES 
('2023-10-01', 500000.00, 1),
('2023-10-02', 300000.00, 2),
('2023-10-03', 250000.00, 3),
('2023-10-04', 150000.00, 4);

-- Insertar ventas
INSERT INTO ventas (fecha, total, id_cliente, id_usuario) VALUES 
('2023-10-10', 45500.00, 1, 2),
('2023-10-11', 25000.00, 2, 2),
('2023-10-12', 15500.00, 3, 3),
('2023-10-13', 60000.00, 4, 3);
