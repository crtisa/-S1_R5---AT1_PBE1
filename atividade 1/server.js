const express = require(`express`);
const app = express();
const PORT = 8081;

app.use(express.json());

app.get(`/mensagem`, (req, res) => {

    try {
        res.status(201).json({ message : `Página principal de mensagens` });
    } catch (error) {
        res.status(500).json(error);
    }
});

app.post(`/mensagem`, (req, res) => {
    try {
        const { mensagem } = req.body;
        console.log(mensagem);
        res.status(201).json({message : `Oi Isabella, você tem 16 anos e torce para o Corinthians`})
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
})

app.listen(PORT, () => {
    console.log(`Servidor executando em http://localhost:${PORT}`);
});