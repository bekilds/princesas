
import express from "express";
import princesas from "./scr/data/princesas.js";

// Criar aplicação com Express e configurar para aceitar JSON
const app = express();
app.use(express.json());

// Carregar variáveis de ambiente e definir constante para porta do servidor

const serverPort = 3000;

// Rota principal GET para "/"
app.get("/", (req, res) => {
    res.send("Bem-vindos(as) ao reino mágico das Princesas Disney! ✨👑");
});



app.get("/princesas", (req, res) => {
    res.json(princesas);
});

app.get("/princesas/:id", (req, res) => {
    let id = req.params.id;
    id = parseInt(id);
    const princesa = princesas.find(b => b.id === id);

    if (princesa) {
        res.status(200).json(princesa);
    } else {
        res.status(404).json({
            menssagem: "bruxo não encontrado"
        })

    }

});


app.get("/princesas/nome/:nome", (req, res) => {

    let nome = req.params.nome.toLowerCase();


    const princesasEncontrados = princesas.filter(b =>
        b.nome.toLowerCase().includes(nome)
    );

    if (princesasEncontrados.length > 0) {

        res.status(200).json(princesasEncontrados);
    } else {

        res.status(404).json({
            mensagem: "princesa(s) nao encontrado(s)!"
        });
    }
});



app.get("/princesas/reino/:reino", (req, res) => {

    let reino = req.params.reino;

    const princesasDoreino = princesas.filter(b => b.reino.toLowerCase().includes(reino));

    if (princesasDoreino.length > 0) {
        res.status(200).json(princesasDoreino);
    } else {

        res.status(404).json({
            mensagem: "Nenhuma princesa foi encontrada no Reino!"
        })
    }
});


app.listen(serverPort, () => {
    console.log("API das princesas está no ar na porta 3000!");
});
