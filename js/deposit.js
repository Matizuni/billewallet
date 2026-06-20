// Si no existe saldo inicial, crearlo

if (localStorage.getItem("saldo") === null) {

    localStorage.setItem(
        "saldo",
        60000
    );

}

// Mostrar saldo actual al cargar la página

$("#saldoActual").text(
    "Saldo actual: $" +
    Number(
        localStorage.getItem("saldo")
    ).toLocaleString("es-CL")
);

// Botón Realizar Depósito

$("#btnDeposit").click(
    function(){

        // Limpiar alertas anteriores

        $("#alert-container").empty();

        // Obtener saldo actual

        let saldoActual =
        parseInt(
            localStorage.getItem("saldo")
        );

        // Validar saldo

        if(
            isNaN(saldoActual)
        ){

            saldoActual = 60000;

        }

        // Obtener monto ingresado

        const monto =
        parseInt(
            $("#amount").val()
        );

        // Validar monto

        if(
            isNaN(monto)
            ||
            monto <= 0
        ){

            $("#alert-container").html(
                `
                <div class="alert alert-danger">
                    Ingrese un monto válido
                </div>
                `
            );

            return;

        }

        // Calcular nuevo saldo

        const nuevoSaldo =
        saldoActual + monto;

        // Guardar saldo actualizado

        localStorage.setItem(
            "saldo",
            nuevoSaldo
        );

        // Guardar último movimiento

        localStorage.setItem(
            "ultimoMovimiento",
            "Depósito de $" +
            monto
        );

        // Actualizar saldo en pantalla

        $("#saldoActual").text(
            "Saldo actual: $" +
            Number(
                nuevoSaldo
            ).toLocaleString("es-CL")
        );

        // Mostrar monto depositado

        $("#mensajeDeposito").text(
            "Monto depositado: $" +
            monto
        );

        // Mostrar mensaje de éxito

        $("#alert-container").html(
            `
            <div class="alert alert-success">
                Depósito realizado correctamente
            </div>
            `
        );

        // Limpiar campo monto

        $("#amount").val("");

        // Volver al menú después de 2 segundos

        setTimeout(
            function(){

                window.location.href =
                "menu.html";

            },
            2000
        );

    }
);