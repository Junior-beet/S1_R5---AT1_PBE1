const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());
app.post('/mensagem', (req, res) => {
    try {
        const {mensagem } = req.body;
        console.log(mensagem);
        res.status(201).json({message:'"Olá, Carlos! Você tem 18 anos e torce para o Real Madrid!"'})
    } catch (error) {
        console.log(mensagem);
        res.status(500).json(error);
    }
})

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})