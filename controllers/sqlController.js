const sqlite3 = require("sqlite3").verbose();
// Base de datos temporal
const db = new sqlite3.Database(":memory:");
db.serialize(() => {
    db.run("CREATE TABLE users (username TEXT, password TEXT)");
    db.run("INSERT INTO users VALUES ('admin', 'password')");
});




exports.formSafe = (req, res) => {
    res.send(`
        <link rel="stylesheet" href="/style.css">
        <h1>SQL Injection (safe)</h1>
        <form method="POST">
            <input name="username" placeholder="Usuario">
            <input name="password" type="password" placeholder="Contraseña">
            <button>Login</button>
        </form>
        <a href="/">Volver</a>
    `);
};

exports.safe = (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    
    // Consultas parametrizadas seguras
    const query = "SELECT * FROM users WHERE username = ? AND password = ?";
    
    db.all(query, [username, password], (err, rows) => {
        if (rows && rows.length > 0) {
            res.send(`<link rel="stylesheet" href="/style.css"><h1>Bienvenido ${rows[0].username}</h1><a href="/sql-safe">Volver</a>`);
        } else {
            res.send(`<link rel="stylesheet" href="/style.css"><h1>El login ha fallado</h1><a href="/sql-safe">Volver</a>`);
        }
    });
};