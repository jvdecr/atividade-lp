const express = require("express");
const app = express();

app.get("/inicio", (req, res) => {
    res.send("Boas vindas fofuxo nao choraxx");
});

app.get("/status" , (req, res) => {
    res.json({
        servidor: "online",
        disciplina: "LP3",
        professora: "Milena",
        hora: new Date().toLocaleString() 
    });
});

app.get("/soma/:a/:b", (req, res) =>{
    const a = Number(req.params.a);
    const b = Number(req.params.b);
    const resultado = a + b;
    res.send(`Resultado: ${resultado}`);
});

app.get("/subtracao/:a/:b", (req, res) =>{
    const a = Number(req.params.a);
    const b = Number(req.params.b);
    const resultado = a - b;
    res.send(`Resultado: ${resultado}`);
});

app.get("/multiplicacao/:a/:b", (req, res) =>{
    const a = Number(req.params.a);
    const b = Number(req.params.b);
    const resultado = a * b;
    res.send(`Resultado: ${resultado}`);
});

const PORTA = 6767;
app.listen(PORTA, () =>{
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});