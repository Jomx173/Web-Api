'use strict'
const Sequelize = require('sequelize');
requiere('dotenv').config();
 

const sequelizeinstance = new Sequelize
(process.env.DB, process.env.USER, process.env.PASSWORD, {

});

const db = {};

db.Sequelize = Sequelize;
db.sequelizeInstance = sequelizeinstance;

