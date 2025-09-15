const express = require('express');
const app = express();
const PORT = 8081;

app.use(xpress.json());

app.post('/soma', (req, res) => {
    try {
        const { numUm, numDois, numTres } = req.body;

        if (isNaN(numUm) || isNaN(numDois) || isNaN(numTres)) {
            return res.status(400).json({
                error: 'Todos os campos devem conter valores numéricos (numUm, numDois, numTres).'
            });
        }

        const resultado = Number(numUm) + Number(numDois) + Number(numTres);

        res.status(201).json({ soma: resultado });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Erro no servidor' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor executando em http://localhost:${PORT}`);
});