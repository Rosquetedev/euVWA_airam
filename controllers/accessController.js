exports.vulnerable = (req, res) => {
    res.send(`
        <link rel="stylesheet" href="/style.css">
        <h1>Panel Admin (vulnerable)</h1>
        <p>Bienvenido al panel del admin.</p>
        <a href="/">Volver</a>
    `);
};

exports.safe = (req, res) => {
    const token = req.query.token;
    
    // Validación manual de seguridad
    if (token !== "admin1234") {
        return res.send(`
            <link rel="stylesheet" href="/style.css">
            <h1>Accesso Denegado</h1>
            <p>Necesitas el token del administrador para ver esta página. Inténtalo con esto /admin-safe?token=admin1234</p>
            <a href="/">Volver</a>
        `);
    }

    res.send(`
        <link rel="stylesheet" href="/style.css">
        <h1>Panel Admin (safe)</h1>
        <p>Bienvenido al panel secreto del Admin. Tu identidad ha sido verificada.</p>
        <a href="/">Volver</a>
    `);
};