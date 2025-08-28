import express from 'express'; //expres permite crear un servidor, apis, 

const app = express(); //app es lavariable que guarda las funciones de express (get, pos, put delete)
app.use(express.json());
//Declarar puerto
const PORT = 3000; 

const equipos = [
  {
    id: 1,
    nombre: "Concretadoras",
    material: "Acero y plástico",
    uso: "Mezclar concreto"
  },
  {
    id: 2,
    nombre: "Andamios",
    material: "Metal",
    uso: "Soportar trabajadores y materiales en altura"
  },
  {
    id: 3,
    nombre: "Formaletas",
    material: "Madera o metal",
    uso: "Dar forma al concreto"
  },
  {
    id: 4,
    nombre: "Cortadoras",
    material: " metal",
    uso: "Cortar materiales de construcción"
  }
];

const clientes = [
  {
    cc: 1010101010,
    nombre: "Gabriela Higuita",
    telefono: 313333222,
    metodoDePago: "Transferencia"

  },
   {
    cc: 2020202020,
    nombre: "Rafael Orozco",
    telefono: 315551122,
    metodoDePago: "Efectivo"

  },
   {
    cc: 3030303030,
    nombre: "Jualián Martínez",
    telefono: 3148408044,
    metodoDePago: "Efectivo"

  }
]


//CREACION API

app.get("/",(req, res) => { //requerimiento y respuesta
    res.send("Bienvenido a la api de equipos de construcción"); //send para enviar
});


//EQUIPOS

//obtener listado de equipos
app.get("/obtener_equipos",(req, res) => {
    res.json(equipos);
});

//obtener una fruta por el index
app.get("/equipos/:id", (req, res) => {
    const id = parseInt(req.params.id-1);
    equipos[id] ? res.json(equipos[id]): res.status(404).send("equipo no encontrado");
});
 
//Insertar datos en el array
app.post("/insertar_equipo", (req, res) => {
    const{nombre} = req.body; //Recibir datos desde posotman o formularios, Desestructurando 
    if(!req.body){
        res.status(404).send(req.body);
    }
    else{
        equipos.push(req.body);
        res.status(201).send("Equipo creado con exito");

    }
});

//CLIENTES
//listado de clientes
app.get("/obtener_clientes",(req, res) => {
  res.json(clientes);
});

//cliente por cedula
app.get("/cliente/:id", (req, res) => {
  const id = parseInt(req.params.id-1);
  clientes[id] ? res.json(clientes[id]): res.status(404).send("cliente no encontrado");
});

//Insertar nuevo cliente
app.post("/insertar_cliente", (req, res) => {
  const{nombre}= req.body;
  if(!req.body){
    res.status(404).send(req.body);
  }
  else{
    clientes.push(req.body);
    res.status(201).send("Cliente creado con exito");
  } 
} );



app.listen(PORT, () => { //escuchar el puerto
    console.log(`Escuhcando por el servidor http://localhost:${PORT}`)
  })


