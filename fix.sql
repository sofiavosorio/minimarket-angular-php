USE minimarket;
SET @col = (SELECT COLUMN_NAME FROM information_schema.columns WHERE table_name = 'usuario' AND table_schema = 'minimarket' AND ordinal_position = 4);
SET @s = CONCAT('ALTER TABLE usuario CHANGE `', @col, '` `contrasena` VARCHAR(100)');
PREPARE stmt FROM @s;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Now retry the failed inserts
TRUNCATE TABLE ventas;
TRUNCATE TABLE usuario;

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
