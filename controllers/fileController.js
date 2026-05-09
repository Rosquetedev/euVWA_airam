const fs = require("fs");
const path = require("path");



exports.formSafe = (req, res) => {

res.send(`

<link rel="stylesheet" href="/style.css">

<h1>File Viewer (safe)</h1>

<form method="POST">
<input name="file" placeholder="Filename">
<button>Abrir</button>
</form>

<a href="/">Volver</a>

`);
};

exports.safe = (req, res) => {

const allowed = ["fichero_public.txt"];

const file = req.body.file;

if (!allowed.includes(file)) {

return res.send("Archivo no permitido");
}

const filePath = path.join(__dirname, "../files", file);

const content = fs.readFileSync(filePath, "utf8");

res.send(`

<link rel="stylesheet" href="/style.css">

<h1>File Content</h1>

<pre>${content}</pre>

`);
};