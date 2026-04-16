const nombre = document.getElementById("nombre").value
const correo = document.getElementById("correo");
const mensaje = document.getElementById("mensaje");

//document.getElementById("formulario-contacto")
//.addEventListener("click",function (e) {
 //   console.console.log("Hola hicieron click en el formulario");
//})
document.getElementById("formulario-contacto")
.addEventListener("submit",function(e) {
    e.preventDefault();
    console.log("Escucho un evento submit");
    console.log(nombre.value);
    console.log(correo.value);
    console.log(mensaje.value);
    Swal.fire({
  title: "Registro Exitoso!",
  text: "Tus datos se han registraron correctamente!",
  icon: "success"
});
})