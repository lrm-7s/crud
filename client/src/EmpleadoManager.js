import React, { useState, useEffect } from "react";
import Axios from "axios";
import Swal from "sweetalert2";
import 'bootstrap/dist/css/bootstrap.min.css';

function EmpleadoManager() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState();
  const [pais, setPais] = useState("");
  const [cargo, setCargo] = useState("");
  const [anios, setAnios] = useState();
  const [id, setId] = useState("");
  const [editar, setEditar] = useState(false);
  const [empleadosList, setEmpleados] = useState([]);

 const add =()=>{
   Axios.post("http://localhost:3001/create",{
      nombre:nombre,
      edad:edad,
      pais:pais,
      cargo:cargo,
      anios:anios
     } ).then(()=>{
      getEmpleados();
       limpiarCampos();
       Swal.fire({
        title:"<strong>Registro Exitos</strong>",
        html:"<i>El empleado "+nombre +"</strong> fue registrado con exito</i>",
        icon: 'success',
        timer:3000
       })

    //  alert("empleado registrado");
     });
  }

  const update = () => {
    Axios.put("http://localhost:3001/update", {
      id,
      nombre,
      edad,
      pais,
      cargo,
      anios
    }).then(() => {
      getEmpleados();
      limpiarCampos();
      Swal.fire({
        title: "<strong>Actualización Exitosa</strong>",
        html: "<i>El empleado " + nombre + " fue actualizado con éxito</i>",
        icon: 'success',
        timer: 3000
      });
    });
  };

  const deleteEmple = (val) => {
    Swal.fire({
      title: 'Confirmar eliminación',
      html: "<i>¿Realmente deseas eliminar a <strong>" + val.nombre + "</strong>?</i>",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminarlo',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        Axios.delete(`http://localhost:3001/delete/${val.id}`).then(() => {
          getEmpleados();
          limpiarCampos();
          Swal.fire({
            icon: 'success',
            title: val.nombre + ' fue eliminado',
            timer: 2000,
            showConfirmButton: false
          });
        }).catch(error => {
          Swal.fire({
            icon: 'error',
            title: 'Oops',
            text: 'No se logró eliminar al empleado',
            footer: JSON.parse(JSON.stringify(error)).message
          });
        });
      }
    });
  };

  const limpiarCampos = () => {
    setNombre("");
    setEdad("");
    setPais("");
    setCargo("");
    setAnios("");
    setId("");
    setEditar(false);
  };

  const editarEmpleado = (val) => {
    setEditar(true);
    setNombre(val.nombre);
    setEdad(val.edad);
    setPais(val.pais);
    setCargo(val.cargo);
    setAnios(val.anios);
    setId(val.id);
  };

  const getEmpleados = () => {
    Axios.get("http://localhost:3001/empleados").then((response) => {
      setEmpleados(response.data);
    });
  };

  useEffect(() => {
    getEmpleados();
  }, []);

  return (
    <div className="container">
      <div className="card text-center">
        <div className="card-header">GESTIÓN DE EMPLEADOS</div>
      <div className="card-body">
        <div className="input-group mb-3">
          <span className ="input-group-text" id="basic-addon1">Nombre:</span >
          <input type ="text" 
          onChange= {(event)=>{
        setNombre(event.target.value);
     } } 
      className="form-control" value={nombre} placeholder="Ingrese un nombre" aria-label="Username" aria-describedby="basic-addon1"></input>
        </div>
        
      <div className="input-group mb-3">
          <span className ="input-group-text" id="basic-addon1">Edad:</span >
          <input type ="number" value={edad}
          onChange= {(event)=>{
        setEdad(event.target.value);
}} 
      className="form-control" placeholder="Ingrese un edad" aria-label="Username" aria-describedby="basic-addon1"></input>
        </div>

      <div className="input-group mb-3">
          <span className ="input-group-text" id="basic-addon1">Pais:</span >
          <input type ="text" value={pais}
           onChange= {(event)=>{
        setPais(event.target.value);
      }}
      className="form-control" placeholder="Ingrese un Pais" aria-label="Username" aria-describedby="basic-addon1"></input>
        </div>

       <div className="input-group mb-3">
          <span className ="input-group-text" id="basic-addon1">Cargo:</span >
          <input type ="text" value={cargo}
          onChange= {(event)=>{
        setCargo(event.target.value);
}} 
      className="form-control" placeholder="Ingrese un Cargo" aria-label="Username" aria-describedby="basic-addon1"></input>
        </div>

      <div className="input-group mb-3">
          <span className ="input-group-text" id="basic-addon1">Anios de experiencia:</span >
          <input type ="number" value={anios}
         onChange= {(event)=>{
        setAnios(event.target.value);
      }} 
      className="form-control" placeholder="Ingrese Anios" aria-label="Username" aria-describedby="basic-addon1"></input>
        </div>

      </div>
        <div className="card-footer text-muted">
          {editar ? (
            <>
              <button className="btn btn-warning m-2" onClick={update}>Actualizar</button>
              <button className="btn btn-info m-2" onClick={limpiarCampos}>Cancelar</button>
            </>
          ) : (
            <button className="btn btn-success" onClick={add}>Registrar</button>
          )}
        </div>
      </div>
      <table className="table table-striped">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">Nombre</th>
          <th scope="col">Edad</th>
          <th scope="col">Pais</th>
          <th scope="col">Cargo</th>
          <th scope="col">Experiencia</th>
          <th scope="col">aciones</th>
         

        </tr>
      </thead>
      <tbody> 
        {
      empleadosList.map ((val,key)=>{
        return<tr key={val.id}>
          
          <th >{val.id}</th>
          <td>{val.nombre}</td>
          <td>{val.edad}</td>
          <td>{val.pais}</td>
          <td>{val.cargo}</td>
          <td>{val.anios}</td>
          <td>
            <div className="btn-group" role="group" aria-label="Basic example">
              <button type="button" 
              onClick={()=>{
                editarEmpleado(val);
              }}
              className="btn btn-info">Editar</button>
              <button type="button" onClick={()=>{
                deleteEmple(val);
              }} className="btn btn-danger">Eliminar</button>

            </div>
          </td>
          
        </tr>
       
      })
    }
        
      </tbody>
   

      </table>
    </div>
  );
}

export default EmpleadoManager;
