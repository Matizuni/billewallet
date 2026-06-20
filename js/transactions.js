// Función para mostrar el último movimiento

function mostrarMovimiento() {

    const movimiento =
    localStorage.getItem(
        "ultimoMovimiento"
    );

    // Si existe un movimiento guardado

    if(movimiento){

        $("#tituloMovimiento").text(
            "Último Movimiento"
        );

        $("#detalleMovimiento").text(
            movimiento
        );

    }
    else{

        $("#tituloMovimiento").text(
            "Sin movimientos"
        );

        $("#detalleMovimiento").text(
            "No hay movimientos registrados"
        );

    }

}

// Mostrar movimiento al cargar la página

mostrarMovimiento();

// Detectar cambio en el filtro

$("#filtroMovimiento").change(
    function(){

        // Obtener opción seleccionada

        const filtro =
        $(this).val();

        // Obtener último movimiento

        const movimiento =
        localStorage.getItem(
            "ultimoMovimiento"
        );

        // Si no existe movimiento

        if(!movimiento){

            $("#detalleMovimiento").text(
                "No hay movimientos registrados"
            );

            return;

        }

        // Mostrar todos

        if(
            filtro === "todos"
        ){

            $("#detalleMovimiento")
            .text(movimiento);

        }

        // Mostrar solo depósitos

        else if(
            filtro === "deposito"
            &&
            movimiento.includes(
                "Depósito"
            )
        ){

            $("#detalleMovimiento")
            .text(movimiento);

        }

        // Mostrar solo transferencias

        else if(
            filtro === "transferencia"
            &&
            movimiento.includes(
                "Transferencia"
            )
        ){

            $("#detalleMovimiento")
            .text(movimiento);

        }

        // No coincide con el filtro

        else{

            $("#detalleMovimiento")
            .text(
                "No hay movimientos para este filtro"
            );

        }

    }
);