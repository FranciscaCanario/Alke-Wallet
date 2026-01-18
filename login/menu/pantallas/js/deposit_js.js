
/*Esta es una función que suma el saldo con el deposito*/
function depositarDinero(saldo,deposito){
    return saldo+deposito
}

/*Aquí guardamos el saldo para cuando ya se cargue una vez 
presionado el botón, pues si ya hizimos un deposito, debe
mostrarse el saldo actualizado. */
let saldoGuardado= localStorage.getItem("saldo");
let saldo;

if (saldoGuardado === null){
    /*Aquí extraemos el monto del saldo inicial que definí (fijo) 
    en el html y lo transformo en un numero para luego operarlo */
    /*Esto es para antes de guardar el monto actualizado*/
    let saldoTexto=document.getElementById("saldo-pantalla").innerText;
    saldoTexto=saldoTexto.replace("$","");
    let saldo=parseInt(saldoTexto,10)
}else{
    /*Esto es para despues de guardar el monto actualizado */
    saldo=parseInt(saldoGuardado,10);
}

/*Aquí actualizo el valor del saldo en la pantalla */
document.getElementById("saldo-pantalla").innerText="$"+saldo;


/*Esto es para guardar los movimientos que se realizaran en el 
deposito*/
let transaccionesGuardadas = localStorage.getItem("transacciones");
let transacciones;

if (transaccionesGuardadas === null) {
    transacciones = [];
} else {
    transacciones = JSON.parse(transaccionesGuardadas);
}





/*Aquí hago funcionar el botón */
const boton=document.getElementById("boton-pantalla");

boton.addEventListener("click", function(){
    /*Aquí extraigo el monto a depositar ingresado en un input
    y luego lo transformo en un numero para operarlo */
    let depositoTexto=document.getElementById("deposito-pantalla").value;
    let deposito=parseInt(depositoTexto,10);
    
    /*Esta es una validación para que el valor de deposito siempre 
    sea mayor que 0 */
    if (isNaN(deposito) || deposito <= 0) return;

    /*Aquí se llama a la funcion que suma saldo y deposito y lo guarda
    en la misma variable */
    saldo=depositarDinero(saldo,deposito);
    
    /*Aquí se realizará un historial del movimiento de depositos 
    que se realizarán en la pantalla. Deberia funcionar para llamarlo 
    en otro archivo. */
    transacciones.push({
        tipo: "deposito",
        monto: deposito,
        saldoResultante: saldo
    });
    
    
    
    /*Aquí estoy guardando el saldo en la memoria del navegador*/
    localStorage.setItem("saldo",saldo);

    /*La información guardada se convierte en una lista o arreglo*/
    localStorage.setItem("transacciones",JSON.stringify(transacciones));
    
    /*Aquí actualizo el valor del saldo en la pantalla */
    document.getElementById("saldo-pantalla").innerText="$"+saldo;


});


$(document).ready(function () {
    $(".div-centro").hide().fadeIn(1000);
});




