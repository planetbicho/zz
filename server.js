const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());

// Conexão com o MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "zona_zero"
});

// LOGIN
app.post("/login", (req, res) => {
    const { email, senha } = req.body;

    const query = "SELECT * FROM usuarios WHERE email = ?";
    db.query(query, [email], async (err, result) => {
        if (err) return res.status(500).send({ error: "Erro no servidor" });

        if (result.length === 0) {
            return res.status(401).send({ error: "Email não encontrado" });
        }

        const usuario = result[0];

        // compara senha digitada com senha criptografada
        const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
        if (!senhaCorreta) {
            return res.status(401).send({ error: "Senha incorreta" });
        }

        // deu certo → retorna OK
        res.send({
            message: "Login realizado com sucesso!",
            id: usuario.id,
            nome: usuario.nome
        });
    });
});

app.listen(5436, () => {
    console.log("Servidor rodando na porta 5436");
});
