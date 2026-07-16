document.addEventListener("DOMContentLoaded", function () {

    const inputBuscar = document.getElementById("buscar");
    const listaContactos = document.getElementById("lista-contactos");
    const mensajeSinBusqueda = document.getElementById("mensaje-sin-busqueda");

    const form = document.getElementById("form-contacto");
    const inputId = document.getElementById("contacto_id");
    const inputNombre = document.getElementById("nombre");
    const inputCorreo = document.getElementById("correo");
    const inputTelefono = document.getElementById("telefono");

    const tituloFormulario = document.getElementById("titulo-formulario");
    const btnGuardar = document.getElementById("btn-guardar");
    const btnCancelar = document.getElementById("btn-cancelar");

    // 1. BÚSQUEDA EN TIEMPO REAL
    inputBuscar.addEventListener("input", function () {
        const texto = inputBuscar.value.trim().toLowerCase();
        const tarjetas = listaContactos.querySelectorAll(".tarjeta-contacto");
        let visibles = 0;

        tarjetas.forEach(function (tarjeta) {
            const nombre = (tarjeta.dataset.nombre || "").toLowerCase();
            const coincide = nombre.includes(texto);
            tarjeta.classList.toggle("oculto", !coincide);
            if (coincide) visibles++;
        });

        mensajeSinBusqueda.classList.toggle("oculto", visibles !== 0 || tarjetas.length === 0);
    });

    // 2. EDITAR CONTACTO
    listaContactos.addEventListener("click", function (evento) {
        const boton = evento.target.closest(".btn-editar");
        if (!boton) return;

        const tarjeta = document.getElementById("contacto-" + boton.dataset.id);
        if (!tarjeta) return;

        inputId.value = tarjeta.dataset.id;
        inputNombre.value = tarjeta.dataset.nombre;
        inputCorreo.value = tarjeta.dataset.correo;
        inputTelefono.value = tarjeta.dataset.telefono;

        activarModoEdicion();
        limpiarErrores();
        form.scrollIntoView({ behavior: "smooth", block: "start" });
        inputNombre.focus();
    });

    function activarModoEdicion() {
        tituloFormulario.textContent = "Editar contacto";
        btnGuardar.textContent = "Actualizar";
        btnCancelar.classList.remove("oculto");
    }

    function activarModoRegistro() {
        tituloFormulario.textContent = "Registrar nuevo contacto";
        btnGuardar.textContent = "Guardar";
        btnCancelar.classList.add("oculto");
        inputId.value = "";
        form.reset();
        limpiarErrores();
    }

    btnCancelar.addEventListener("click", activarModoRegistro);

    // 3. ELIMINAR CON CONFIRMACIÓN
    listaContactos.addEventListener("submit", function (evento) {
        const formEliminar = evento.target.closest(".form-eliminar");
        if (!formEliminar) return;

        const confirmado = confirm("¿Seguro que deseas eliminar este contacto?");
        if (!confirmado) {
            evento.preventDefault();
        }
    });

    // 4. VALIDACIONES ANTES DE ENVIAR
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexTelefono = /^[0-9+\-\s()]+$/;

    form.addEventListener("submit", function (evento) {
        limpiarErrores();
        let esValido = true;

        const nombre = inputNombre.value.trim();
        const correo = inputCorreo.value.trim();
        const telefono = inputTelefono.value.trim();

        if (nombre === "") {
            mostrarError(inputNombre, "error-nombre", "El nombre es obligatorio.");
            esValido = false;
        }

        if (correo === "") {
            mostrarError(inputCorreo, "error-correo", "El correo es obligatorio.");
            esValido = false;
        } else if (!regexCorreo.test(correo)) {
            mostrarError(inputCorreo, "error-correo", "Ingresa un correo con formato válido (ej. nombre@dominio.com).");
            esValido = false;
        }

        if (telefono === "") {
            mostrarError(inputTelefono, "error-telefono", "El teléfono es obligatorio.");
            esValido = false;
        } else if (!regexTelefono.test(telefono)) {
            mostrarError(inputTelefono, "error-telefono", "El teléfono no debe contener letras.");
            esValido = false;
        }

        if (!esValido) {
            evento.preventDefault();
        }
    });

    function mostrarError(input, idSpanError, mensaje) {
        input.classList.add("input-invalido");
        document.getElementById(idSpanError).textContent = mensaje;
    }

    function limpiarErrores() {
        document.querySelectorAll(".campo input").forEach(function (input) {
            input.classList.remove("input-invalido");
        });
        document.querySelectorAll(".error").forEach(function (span) {
            span.textContent = "";
        });
    }
});