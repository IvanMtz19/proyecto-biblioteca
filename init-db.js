import mysql from 'mysql2/promise';

const poblarBaseDeDatos = async () => {
    try {
        // Configuración de la conexión a tu base de datos local
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root', // Tu usuario de MySQL
            password: '', // Pon aquí tu contraseña de MySQL si tienes una
            database: 'biblioteca_db' // Asegúrate de crear esta BD en tu gestor SQL (ej. phpMyAdmin o Workbench)
        });

        console.log('✅ Conexión exitosa a la base de datos.');

        // Crear la tabla "libros"
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS libros (
                id INT AUTO_INCREMENT PRIMARY KEY,
                titulo VARCHAR(200) NOT NULL,
                autor VARCHAR(100) NOT NULL,
                anio_publicacion INT,
                disponible BOOLEAN DEFAULT TRUE
            )
        `);
        console.log('✅ Tabla "libros" verificada/creada.');

        // Insertar datos de prueba
        await connection.execute(`
            INSERT INTO libros (titulo, autor, anio_publicacion)
            VALUES 
            ('Cien Años de Soledad', 'Gabriel García Márquez', 1967),
            ('1984', 'George Orwell', 1949),
            ('El Principito', 'Antoine de Saint-Exupéry', 1943)
        `);
        console.log('✅ Datos de prueba insertados correctamente.');

        await connection.end();
    } catch (error) {
        console.error('❌ Error al configurar la base de datos:', error.message);
    }
};

poblarBaseDeDatos();