
//agregar un submit de jquery
//mostar los depositos y transacciones con show o hide





/*Aquí guardamos el saldo para cuando ya se cargue una vez 
presionado el botón, pues si ya hizimos una transferencia, debe
mostrarse el saldo actualizado. */
let saldoGuardado= localStorage.getItem("saldo");
let saldo;

if (saldoGuardado === null){
   saldoGuardado=0;
}else{
    /*Esto es para despues de guardar el monto actualizado */
    saldo=parseInt(saldoGuardado,10);
}

/*Aquí actualizo el valor del saldo en la pantalla */
document.getElementById("saldo-pantalla").innerText="$"+saldo;






/* ===== TRANSACCIONES ===== */

/*Creamos una variable para guadar transacciones las que se extraen
del localStorage, si no hay algo guardado crea una variable vacia 
y sino guarda lo existente */
let transaccionesGuardadas = localStorage.getItem("transacciones");
let transacciones;

if (transaccionesGuardadas === null) {
    transacciones = [];
} else {
    transacciones = JSON.parse(transaccionesGuardadas);
}


/* ===== TABLAS ===== */
/**Obtenemos la informacion de las tablas */
const tablas = document.querySelectorAll(".div-transacciones table");
/** Creamos tablas para deposito y transferencias*/
const tablaDepositos = tablas[0];
const tablaTransferencias = tablas[1];

/**Limpiamos las tablas(no estoy segura de que este paso sea necesario) */
tablaDepositos.innerHTML = "";
tablaTransferencias.innerHTML = "";


/* ===== MOSTRAR MOVIMIENTOS ===== */
/**Creamos 2 arreglos que guarden depositos y transferencias por separado */
const depositos = transacciones.filter(t => t.tipo === "deposito");
const transferencias = transacciones.filter(t => t.tipo === "transferencia");

/* Tomamos solo los últimos 10 */
const ultimosDepositos = depositos.slice(-10);
const ultimasTransferencias = transferencias.slice(-10);


/* ===== MOSTRAR DEPÓSITOS ===== */
ultimosDepositos.forEach(function (movimiento) {
    const fila = document.createElement("tr");

    const tipo = document.createElement("td");
    tipo.innerText = "Depósito";

    const espacio = document.createElement("td");
    espacio.innerText = "";

    const monto = document.createElement("td");
    monto.innerText = "+$" + movimiento.monto;

    fila.appendChild(tipo);
    fila.appendChild(espacio);
    fila.appendChild(monto);

    tablaDepositos.appendChild(fila);
});


/* ===== MOSTRAR TRANSFERENCIAS ===== */
ultimasTransferencias.forEach(function (movimiento) {
    const fila = document.createElement("tr");

    const tipo = document.createElement("td");
    tipo.innerText = "Transferencia";

    const espacio = document.createElement("td");
    espacio.innerText = "";

    const monto = document.createElement("td");
    monto.innerText = "-$" + movimiento.monto;

    fila.appendChild(tipo);
    fila.appendChild(espacio);
    fila.appendChild(monto);

    tablaTransferencias.appendChild(fila);
});





/**Animación con Jquery */
$(document).ready(function() {
  // Ocultar ambos div al cargar la página
  $('#tran-depositos').hide();
  $('#tran-transferencias').hide();


  ///////////////////DEPOSITO/////////////////
  /**Mostrar al presionar botón "ver deposito*/
  $('#ver-deposito').click(function(){
    $('#tran-depositos').show();
  });

  /**Ocultar al presionar boton "ocultar" */
  $('#ocultar-deposito').click(function(){
    $('#tran-depositos').hide();
  });

  ///////////////TRANSFERENCIA/////////////////////
  /**Mostrar al presionar botón "ver transferencia*/
  $('#ver-transferencia').click(function(){
    $('#tran-transferencias').show();
  });

  /**Ocultar al presionar boton "ocultar" */
  $('#ocultar-transferencia').click(function(){
    $('#tran-transferencias').hide();
  });

});

$(document).ready(function () {
    $(".div-centro").hide().fadeIn(1000);
});
