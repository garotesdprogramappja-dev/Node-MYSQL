const express = require('express')

const app = express()
const conexaoBd = require("./server/db")
conexaoBd

const PORT = 3023

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta: ${PORT}`)
})