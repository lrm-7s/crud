const express = require("express");
const app =express  ();
const mysql = require("mysql2");
const cors = require ("cors");

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"empleados_crud",
});

app.post("/create",(req,res)=>{
    const nombre = req.body.nombre;
    const edad = req.body.edad;
    const pais = req.body.pais;
    const cargo = req.body.cargo;
    const anios = req.body.anios;

   db.query('INSERT INTO empleados(nombre,edad,pais,cargo,anios) VALUES(?,?,?,?,?)',[nombre,edad,pais,cargo,anios],
(err,result)=>{
    if (err){
        console.log(err);
    }else{
        res.send(result);

    }
}
   );

});
app.get("/empleados",(req,res)=>{
    
   db.query('SELECT * FROM empleados',
(err,result)=>{
    if (err){
        console.log(err);
    }else{
        res.send(result);

    }
}
   );

});
app.put("/update",(req,res)=>{
    const id = req.body.id;
    const nombre = req.body.nombre;
    const edad = req.body.edad;
    const pais = req.body.pais;
    const cargo = req.body.cargo;
    const anios = req.body.anios;

   db.query('UPDATE empleados SET nombre=?,edad=?,pais=?,cargo=?,anios=? WHERE id=?' ,[nombre,edad,pais,cargo,anios,id],
(err,result)=>{
    if (err){
        console.log(err);
    }else{
        res.send(" empleado actualizado");

    }
}
   );

});
app.delete("/delete/:id",(req,res)=>{
    const id = req.params.id;
   

   db.query('DELETE FROM empleados WHERE id=?' ,id,
(err,result)=>{
    if (err){
        console.log(err);
    }else{
        res.send(result);

    }
}
   );

});




// Registro de usuario
app.post("/register", (req, res) => {
    const { username, password } = req.body;

    const sql = "INSERT INTO usuarios (username, password) VALUES (?, ?)";
    db.query(sql, [username, password], (err, result) => {
        if (err) {
            console.log(err);
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).send("El usuario ya existe.");
            }
            return res.status(500).send("Error al registrar el usuario.");
        }
        res.send("Usuario registrado exitosamente.");
    });
});

// Login de usuario
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM usuarios WHERE username = ? AND password = ?";
    db.query(sql, [username, password], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send("Error en el servidor.");
        }

        if (result.length > 0) {
            res.send("Inicio de sesión exitoso.");
        } else {
            res.status(401).send("Usuario o contraseña incorrectos.");
        }
    });
});
app.listen(3001,()=>{
    console.log("corriendo en el puert0 3001")
})
