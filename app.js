import express from "express";

const app = express();

app.get("/huevos", (req, res) => {
    res.send("Apoco si puto manco?")
});

app.listen(4000, () => {
    console.log("Si se escucha mamalon");
})

