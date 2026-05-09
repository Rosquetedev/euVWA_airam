const escapeHtml = require("escape-html");

let comments = [];


exports.reflectedSafe = (req, res) => {

const name = escapeHtml(req.query.name || "");

res.send(`

<link rel="stylesheet" href="/style.css">

<h1>Reflected XSS (safe)</h1>

<form>
<input name="name">
<button>Envíar</button>
</form>

<p>Hola ${name}</p>

<a href="/">Volver</a>

`);

};


exports.storedSafeForm = (req, res) => {

const list = comments
.map(c => `<li>${escapeHtml(c)}</li>`)
.join("");

res.send(`

<link rel="stylesheet" href="/style.css">

<h1>Stored XSS (safe)</h1>

<form method="POST">
<input name="comment">
<button>Envíar</button>
</form>

<ul>${list}</ul>

`);

};

exports.storedSafe = (req, res) => {

comments.push(req.body.comment || "");

res.redirect("/xss/stored-safe");

};