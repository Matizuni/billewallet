// Obtener saldo guardado
const saldo = localStorage.getItem("saldo") || 0;

// Mostrar saldo en pantalla
$("#saldo").text(
    "$" + Number(saldo).toLocaleString("es-CL")
);

// Botón Depositar
const btnDeposit =
$("#btnDeposit").click(
    function(event){

        event.preventDefault();

        alert("Redirigiendo a Depósito");

        window.location.href =
        "deposit.html";

    }
);

// Botón Enviar
const btnSend =
$("#btnSend").click(
    function(event){

        event.preventDefault();

        alert("Redirigiendo a Enviar Dinero");

        window.location.href =
        "sendmoney.html";

    }
);

// Botón Movimientos
const btnMovimientos =
$("#btnMovimientos").click(
    function(event){

        event.preventDefault();

        alert("Redirigiendo a Últimos Movimientos");

        window.location.href =
        "transactions.html";

    }
);

// Botón Salir
const btnExit =
$("#btnExit").click(
    function(event){

        event.preventDefault();

        window.location.href =
        "login.html";

    }
);