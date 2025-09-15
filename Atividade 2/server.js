const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());
app.post('/soma', (req, res) => {
    try {
        const {Numero1, Numero2, Numero3} = req.body; 
        console.log(mensagem);

        const n1 = (Numero1);
        const n2 = (Numero2);
        const n3 = (Numero3);

        
        if (
            Numero1 === undefined ||
            Numero2 === undefined ||
            Numero3 === undefined
        )
        
        res.status(201).json({message:""})
    } catch (error) {
        console.log(mensagem);
        res.status(500).json(error);
    }
})

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})