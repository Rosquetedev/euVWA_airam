exports.vulnerable = (req, res) => {
    try {
        throw new Error("La conexión a la base de datos falló para root@127.0.0.1 with password 'root123'"); // Error simulado
    } catch (err) {
        res.send(`
            <link rel="stylesheet" href="/style.css">
            <h1>Error 500 (vulnerable)</h1>
            <pre>${err.stack}</pre>
            <a href="/">Volver</a>
        `);
    }
};

exports.safe = (req, res) => {
    try {
        throw new Error("La conexión a la base de datos falló para root@127.0.0.1 with password 'root123'"); 
    } catch (err) {
        console.error("[LOG INTERNO]:", err.message); // Solo para el admin
        res.send(`
            <link rel="stylesheet" href="/style.css">
            <h1>Error 500 (safe)</h1>
            <p>Hubo un error. Por favor inténtalo más tarde.</p>
            <a href="/">Volver</a>
        `);
    }
};