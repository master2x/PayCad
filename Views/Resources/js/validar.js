document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('.code-input');
    const validateBtn = document.getElementById('validateBtn');
    const userNameSpan = document.getElementById('userName');

    function loadUserData() {
        let userName = sessionStorage.getItem('userName');
        if (!userName) {
            const userData = sessionStorage.getItem('userData');
            if (userData) {
                try {
                    userName = JSON.parse(userData).nombre;
                } catch {
                    console.warn('Error al parsear userData');
                }
            }
        }
        if (!userName) userName = 'Usuario';

        const nombreFormateado = userName
            .split(' ')
            .map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
            .join(' ');

        if (userNameSpan) {
            userNameSpan.textContent = nombreFormateado;
        }
    }
    loadUserData();

    inputs.forEach((input, index) => {
        input.addEventListener('input', e => {
            if (!/^\d$/.test(e.target.value) && e.target.value !== '') {
                e.target.value = '';
                return;
            }
            if (e.target.value && index < inputs.length - 1) {
                inputs[index + 1].focus();
            }
            clearErrorStyles();
        });

        input.addEventListener('keydown', e => {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                inputs[index - 1].focus();
            }
        });

        input.addEventListener('focus', e => e.target.select());
    });

    validateBtn.addEventListener('click', function() {
        const enteredCode = Array.from(inputs).map(i => i.value).join('');
        if (enteredCode.length !== 5) {
            showError('Por favor completa todos los dígitos');
            return;
        }
        if (validateCode(enteredCode)) {
            sessionStorage.setItem('codeValidated', 'true');
            showSuccess();
            setTimeout(() => window.location.href = './dashboard.html', 1000);
        } else {
            showError('Código incorrecto');
        }
    });

    function validateCode(enteredCode) {
        let lastGeneratedCode = null;
        const currentCodeData = sessionStorage.getItem('currentCode');
        if (currentCodeData) {
            try {
                lastGeneratedCode = JSON.parse(currentCodeData).codigo;
            } catch {}
        }
        if (!lastGeneratedCode) {
            lastGeneratedCode = sessionStorage.getItem('lastCode') || localStorage.getItem('lastCode');
        }
        return enteredCode === lastGeneratedCode;
    }

    function showError(message) {
        inputs.forEach(i => i.classList.add('error'));
        let errorMsg = document.querySelector('.error-message');
        if (!errorMsg) {
            errorMsg = document.createElement('p');
            errorMsg.className = 'error-message';
            errorMsg.style.color = '#ef4444';
            errorMsg.style.fontSize = '14px';
            errorMsg.style.textAlign = 'center';
            errorMsg.style.marginTop = '10px';
            document.querySelector('.verification-section').appendChild(errorMsg);
        }
        errorMsg.textContent = message;
        setTimeout(() => {
            inputs.forEach(i => i.value = '');
            inputs[0].focus();
        }, 1000);
    }

    function showSuccess() {
        inputs.forEach(i => i.classList.add('success'));
        validateBtn.textContent = 'Código Válido';
        validateBtn.style.background = '#10b981';
    }

    function clearErrorStyles() {
        inputs.forEach(i => i.classList.remove('error'));
    }

    if (inputs.length > 0) inputs[0].focus();

    const newCodeLink = document.getElementById('newCodeLink');
    if (newCodeLink) {
        newCodeLink.addEventListener('click', e => {
            e.preventDefault();
            sessionStorage.setItem('fromValidation', 'true');
            window.location.href = './codigo.html';
        });
    }
});
