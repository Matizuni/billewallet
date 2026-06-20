// Botón Login

$("#btnLogin").click(
    function () {

        // Obtener datos del formulario

        const email =
        $("#email").val();

        const password =
        $("#password").val();

        // Validar credenciales

        if (
            email === "matirekor2@gmail.com"
            &&
            password === "matirekor123123"
        ) {

            // Mostrar mensaje de éxito

            $("#alert-container").html(
                `
                <div class="alert alert-success">
                    Inicio de sesión exitoso
                </div>
                `
            );

            // Redirigir al menú después de 2 segundos

            setTimeout(
                function () {

                    window.location.href =
                    "menu.html";

                },
                2000
            );

        }
        else {

            // Mostrar mensaje de error

            $("#alert-container").html(
                `
                <div class="alert alert-danger">
                    Usuario o contraseña incorrectos
                </div>
                `
            );

        }

    }
);