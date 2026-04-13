USE minimarket;
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE ventas;
TRUNCATE TABLE usuario;
SET FOREIGN_KEY_CHECKS = 1;

-- Insertar usuarios
INSERT INTO usuario (nombre, usuario, contrasena) VALUES 
('Administrador', 'admin', 'admin123'),
('Juan Perez', 'jperez', 'password123'),
('Maria Lopez', 'mlopez', 'clave456');

-- Insertar ventas
INSERT INTO ventas (fecha, total, id_cliente, id_usuario) VALUES 
('2023-10-10', 45500.00, 1, 1),
('2023-10-11', 25000.00, 2, 2),
('2023-10-12', 15500.00, 3, 3),
('2023-10-13', 60000.00, 4, 3);
