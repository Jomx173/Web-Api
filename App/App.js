'use strict'

const express = require('express');
const cors = require('cors');
const app = express();

// LA API SE PUEDE CONSUMIR DESDE CUALQUIER ORIGEN
app.use(
    cors({origin: '*'})
);

app.use(express.json());

app.use(express.urlencoded({extended: false}));
 // Todo : llamar a los Controladores  desde aca. const = require('./routes/Controller')

 //TODO: Crear las rutas. app.use('/api/role', Controller)


 module.exports = app;
