const express = require('express');
const mysql = require('mysql2');

const app = express();

let db;

function conectarDB(){

    db = mysql.createConnection({
        host:'db',
        user:'root',
        password:'root123',
        database:'practica_db'
    });

    db.connect((err)=>{

        if(err){
            console.log("MySQL no disponible, reintentando en 5 segundos...");
            setTimeout(conectarDB,5000);
            return;
        }

        console.log("Conectado a MySQL");

    });

}

conectarDB();

app.get('/',(req,res)=>{
    res.send('API funcionando con Docker Compose');
});

app.get('/usuarios',(req,res)=>{

    db.query('SELECT NOW() AS fecha',(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

app.listen(3000,()=>{
    console.log('Servidor ejecutándose en puerto 3000');
});