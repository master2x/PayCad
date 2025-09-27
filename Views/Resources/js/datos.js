document.addEventListener('DOMContentLoaded', function() {
    const nombreInput = document.getElementById('Nombre');
    const saldoInput = document.getElementById('Price');
    const botonSiguiente = document.querySelector('.boton');

    const datosGuardados = sessionStorage.getItem('userName');
    if (datosGuardados) {
        nombreInput.value = datosGuardados;
        const saldoGuardado = sessionStorage.getItem('userBalance');
        if (saldoGuardado) {
            saldoInput.value = saldoGuardado;
        }
    }

    function validarNombre(nombre) {
        if (!nombre || nombre.trim().length === 0) {
            return 'El nombre es obligatorio';
        }
        if (nombre.trim().length < 2) {
            return 'El nombre debe tener al menos 2 caracteres';
        }
        if (nombre.trim().length > 30) {
            return 'El nombre no puede exceder 30 caracteres';
        }
        const regex = /^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ\s'-]+$/;
        if (!regex.test(nombre.trim())) {
            return 'El nombre solo puede contener letras y espacios';
        }
        return null;
    }

    function validarSaldo(saldo) {
        if (!saldo || saldo.toString().trim() === '') {
            return 'El saldo inicial es obligatorio';
        }
        const saldoNum = parseFloat(saldo);
        if (isNaN(saldoNum)) {
            return 'El saldo debe ser un número válido';
        }
        if (saldoNum < 0) {
            return 'El saldo no puede ser negativo';
        }
        if (saldoNum > 999999999) {
            return 'El saldo no puede exceder $999.999.999';
        }
        return null;
    }

    function mostrarError(input, mensaje) {
        limpiarError(input);
        input.classList.add('error');

        let errorDiv = input.parentNode.querySelector('.error-message');
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            input.parentNode.appendChild(errorDiv);
        }
        errorDiv.textContent = mensaje;
        errorDiv.style.display = 'block';
        input.focus();
    }

    function limpiarError(input) {
        input.classList.remove('error');
        const errorMessage = input.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.style.display = 'none';
        }
    }

    nombreInput.addEventListener('input', function() {
        limpiarError(this);
    });

    saldoInput.addEventListener('input', function() {
        limpiarError(this);
        let valor = this.value.replace(/\D/g, '');
        if (valor.length > 9) valor = valor.substring(0, 9);
        this.value = valor;
    });

    function guardarDatos() {
        const nombre = nombreInput.value.trim();
        const saldoInicial = parseFloat(saldoInput.value) || 0;

        sessionStorage.setItem('userName', nombre);
        sessionStorage.setItem('userBalance', saldoInicial.toString());
        localStorage.setItem('userName', nombre);
        localStorage.setItem('userBalance', saldoInicial.toString());

        const userData = {
            nombre,
            saldoInicial,
            fechaCreacion: new Date().toISOString()
        };
        sessionStorage.setItem('userData', JSON.stringify(userData));

        console.log('✅ Datos guardados:', userData);
        return true;
    }

    function validarFormulario() {
        let esValido = true;
        limpiarError(nombreInput);
        limpiarError(saldoInput);

        const errorNombre = validarNombre(nombreInput.value);
        if (errorNombre) {
            mostrarError(nombreInput, errorNombre);
            esValido = false;
        }
        const errorSaldo = validarSaldo(saldoInput.value);
        if (errorSaldo) {
            mostrarError(saldoInput, errorSaldo);
            esValido = false;
        }
        return esValido;
    }

    botonSiguiente.addEventListener('click', function(e) {
        e.preventDefault();
        if (validarFormulario()) {
            if (guardarDatos()) {
                window.location.href = './validar.html';
            }
        }
    });

    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            botonSiguiente.click();
        }
    });
    setTimeout(() => nombreInput.focus(), 100);
});
