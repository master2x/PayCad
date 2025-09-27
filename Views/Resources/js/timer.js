let timeLeft = 10;
let timerInterval;
let currentCode = '';

const timerElement = document.getElementById('timer');
const nextButton = document.getElementById('nextBtn');
const digits = [
    document.getElementById('digit1'),
    document.getElementById('digit2'),
    document.getElementById('digit3'),
    document.getElementById('digit4'),
    document.getElementById('digit5')
];

function generateRandomCode() {
    const newCode = [];
    for (let i = 0; i < 5; i++) {
        newCode.push(Math.floor(Math.random() * 10));
    }
    return newCode;
}

function updateCode(animate = true) {
    const newCode = generateRandomCode();
    currentCode = newCode.join(''); 
    
    sessionStorage.setItem('lastCode', currentCode);
    localStorage.setItem('lastCode', currentCode); 
    
    const codeData = {
        codigo: currentCode,
        timestamp: new Date().getTime()
    };
    sessionStorage.setItem('currentCode', JSON.stringify(codeData));
    
    console.log('Nuevo código generado:', currentCode); 
    
    digits.forEach((digit, index) => {
        if (animate) {
            digit.classList.add('updating');
        }
        
        setTimeout(() => {
            digit.textContent = newCode[index];
            if (animate) {
                digit.classList.remove('updating');
            }
        }, animate ? 150 : 0);
    });
}

function updateTimer() {
    timerElement.textContent = timeLeft + 's';
    
    if (timeLeft <= 0) {
        timeLeft = 10;
        updateCode(true);
    } else {
        timeLeft--;
    }
}

function startTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    timerInterval = setInterval(updateTimer, 1000);
}

function getCurrentCode() {
    return digits.map(digit => digit.textContent).join('');
}

function verificarDatosUsuario() {
    const userName = sessionStorage.getItem('userName');
    const userBalance = sessionStorage.getItem('userBalance');
    const fromValidation = sessionStorage.getItem('fromValidation');
    
    console.log('Verificando datos del usuario:');
    console.log('- userName:', userName);
    console.log('- userBalance:', userBalance);
    console.log('- fromValidation:', fromValidation);
    
    return {
        tienenDatos: userName && userBalance,
        desdeValidacion: fromValidation === 'true'
    };
}

nextButton.addEventListener('click', function(e) {
    e.preventDefault();
    
    const finalCode = getCurrentCode();
    sessionStorage.setItem('lastCode', finalCode);
    localStorage.setItem('lastCode', finalCode);
    
    const codeData = {
        codigo: finalCode,
        timestamp: new Date().getTime()
    };
    sessionStorage.setItem('currentCode', JSON.stringify(codeData));
    
    console.log('Código final guardado:', finalCode);
    
    const estadoDatos = verificarDatosUsuario();
    
    sessionStorage.removeItem('fromValidation');
    
    if (estadoDatos.tienenDatos || estadoDatos.desdeValidacion) {
        console.log('Navegando a validar.html (datos existentes)');
        window.location.href = './validar.html';
    } else {
        console.log('Navegando a datos.html (primera vez)');
        window.location.href = './datos.html';
    }
});

function limpiarDatos() {
    sessionStorage.removeItem('userName');
    sessionStorage.removeItem('userBalance');
    sessionStorage.removeItem('userData');
    sessionStorage.removeItem('fromValidation');
    sessionStorage.removeItem('codeValidated');
    sessionStorage.removeItem('lastCode');
    sessionStorage.removeItem('currentCode');
    localStorage.removeItem('lastCode');
    console.log('Todos los datos limpiados');
}

window.limpiarDatos = limpiarDatos;

document.addEventListener('DOMContentLoaded', function() {
    console.log('Timer inicializado');
    console.log('Estado inicial de datos:', verificarDatosUsuario());
    
    updateCode(false);
    
    startTimer();
    
    const urlParams = new URLSearchParams(window.location.search);
    const userName = urlParams.get('name');
    const userBalance = urlParams.get('balance');
    
    if (userName) {
        sessionStorage.setItem('userName', userName);
        console.log('Nombre cargado desde URL:', userName);
    }
    if (userBalance) {
        sessionStorage.setItem('userBalance', userBalance);
        console.log('Saldo cargado desde URL:', userBalance);
    }
});

document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        if (timerInterval) {
            clearInterval(timerInterval);
            console.log('Timer pausado (página oculta)');
        }
    } else {
        startTimer();
        console.log('Timer reanudado (página visible)');
    }
});

window.addEventListener('beforeunload', function() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
});

document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        nextButton.click();
    }
});