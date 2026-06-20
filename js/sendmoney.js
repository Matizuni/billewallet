// Ocultar formulario al iniciar

$("#formContacto").hide();

// Mostrar contacto guardado

const nombreGuardado =
localStorage.getItem(
    "contactoNombre"
);

const bancoGuardado =
localStorage.getItem(
    "contactoBanco"
);

const correoGuardado =
localStorage.getItem(
    "contactoCorreo"
);

if(nombreGuardado){

    $("#contactoNombre")
    .text(nombreGuardado);

}

if(bancoGuardado){

    $("#contactoBanco")
    .text(bancoGuardado);

}

if(correoGuardado){

    $("#contactoCorreo")
    .text(correoGuardado);

}

// Mostrar formulario

$("#btnAgregar").click(
    function(event){

        event.preventDefault();

        $("#formContacto")
        .slideDown();

    }
);

// Ocultar formulario

$("#btnCancelar").click(
    function(){

        $("#formContacto")
        .slideUp();

    }
);

// Guardar contacto

$("#btnGuardarContacto").click(
    function(){

        const nombre =
        $("#nuevoNombre").val();

        const correo =
        $("#nuevoCorreo").val();

        const cbu =
        $("#nuevoCBU").val();

        const alias =
        $("#nuevoAlias").val();

        const banco =
        $("#nuevoBanco").val();

        if(
            nombre === ""
            ||
            correo === ""
            ||
            cbu === ""
            ||
            alias === ""
            ||
            banco === ""
        ){

            alert(
                "Complete todos los campos"
            );

            return;

        }

        localStorage.setItem(
            "contactoNombre",
            nombre
        );

        localStorage.setItem(
            "contactoCorreo",
            correo
        );

        localStorage.setItem(
            "contactoCBU",
            cbu
        );

        localStorage.setItem(
            "contactoAlias",
            alias
        );

        localStorage.setItem(
            "contactoBanco",
            banco
        );

        $("#contactoNombre")
        .text(nombre);

        $("#contactoBanco")
        .text(banco);

        $("#contactoCorreo")
        .text(correo);

        $("#nuevoNombre").val("");
        $("#nuevoCorreo").val("");
        $("#nuevoCBU").val("");
        $("#nuevoAlias").val("");
        $("#nuevoBanco").val("");

        $("#formContacto")
        .slideUp();

        alert(
            "Contacto agregado correctamente"
        );

    }
);

// Transferir dinero

$("#btnTransferir").click(
    function(event){

        event.preventDefault();

        const monto =
        parseInt(
            prompt(
                "Monto a transferir"
            )
        );

        if(
            isNaN(monto)
            ||
            monto <= 0
        ){

            alert(
                "Ingrese un monto válido"
            );

            return;

        }

        const saldoActual =
        parseInt(
            localStorage.getItem(
                "saldo"
            )
        );

        if(
            monto > saldoActual
        ){

            alert(
                "Saldo insuficiente"
            );

            return;

        }

        const nuevoSaldo =
        saldoActual - monto;

        localStorage.setItem(
            "saldo",
            nuevoSaldo
        );

        localStorage.setItem(
            "ultimoMovimiento",
            "Transferencia de $" +
            monto
        );

        $("#mensajeTransferencia")
        .html(
            `
            <div class="alert alert-success">
                Transferencia realizada correctamente
            </div>
            `
        );

    }
);