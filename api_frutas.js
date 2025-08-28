import express from 'express'; //expres permite crear un servidor, apis, 

const app = express(); //app es lavariable que guarda las funciones de express (get, pos, put delete)
//Declarar puerto
const PORT = 3000; 

const frutas = ["Manzana","Naranja","Limón","Maracuyá"];


//CREACION API

app.get("/",(req, res) => { //requerimiento y respuesta
    res.send("Bienvenido a la api de frutas 3146154"); //send para enviar
});

//obtener listado de frutas
app.get("/obtener_frutas",(req, res) => {
    res.json(frutas);
});

//obtener una fruta por el index
app.get("/frutas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    frutas[id] ? res.json(frutas[id]): res.status(404).send("Fruta no encontrada");
});



app.listen(PORT, () => { //escuchar el puerto
    console.log(`Escuchando por el servidor http://localhost:${PORT}`)
  })