const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

const NOME_ESPERADO = "Junior";
const SENHA_CORRETA = '16585';

app.post('/login', (req, res) => {
    const { usuario, senha } = req.body;

    if (usuario === NOME_ESPERADO && senha === SENHA_CORRETA) {
        return res.status(200).json({ mensagem: 'Login realizado com sucesso!' });
    } else {
        return res.status(401).json({
            erro: 'Senhas ou Usuário incorretos',
            usuario: usuario
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});