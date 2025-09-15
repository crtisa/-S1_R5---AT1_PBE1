const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/login', (req, res) => {
    try {
        const { usuario, senha } = req.body;
        console.log(`Login realizado: ${usuario}`);

        if (!usuario || !senha) {
            return res.status(400).json({ error: 'Informe um usuário e senha' });
        }

        res.status(200).json({ message: `Login realizado com sucesso para ${usuario}!` });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Erro no servidor' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor executando em http://localhost:${PORT}`);
});