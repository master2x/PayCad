document.addEventListener('DOMContentLoaded', function() {
    const userNameSpan = document.getElementById('userName');
    const totalBalanceSpan = document.getElementById('totalBalance');
    const transferBtn = document.querySelector('.action-btn.primary');
    const rechargeBtn = document.querySelector('.action-btn.secondary');

    function formatearCOP(numero) {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(numero);
    }

    function formatearCOPAlternativo(numero) {
        return '$' + numero.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }

    function cargarDatosUsuario() {
        const userData = sessionStorage.getItem('userData');
        if (!userData) {
            alert('Sesión expirada. Serás redirigido al inicio.');
            window.location.href = './datos.html';
            return null;
        }

        try {
            const datos = JSON.parse(userData);

            if (userNameSpan && datos.nombre) {
                const nombreFormateado = datos.nombre
                    .split(' ')
                    .map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
                    .join(' ');
                userNameSpan.textContent = nombreFormateado;
            }

            if (totalBalanceSpan) {
                const saldoInicial = datos.saldoInicial || 0;
                try {
                    totalBalanceSpan.textContent = formatearCOP(saldoInicial);
                } catch {
                    totalBalanceSpan.textContent = formatearCOPAlternativo(saldoInicial);
                }
            }

            return datos;
        } catch (error) {
            console.error('Error al parsear datos:', error);
            window.location.href = './datos.html';
            return null;
        }
    }

    function actualizarHora() {
        const timeElement = document.querySelector('.time');
        if (timeElement) {
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, '0');
            const minutes = now.getMinutes().toString().padStart(2, '0');
            timeElement.textContent = `${hours}:${minutes}`;
        }
    }

    function animarTransacciones() {
        const transactionItems = document.querySelectorAll('.transaction-item');
        transactionItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
                item.style.transition = 'all 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 100 * (index + 1));
        });
    }

    if (transferBtn) {
        transferBtn.addEventListener('click', () => {
            alert('Función de transferencia próximamente disponible');
        });
    }
    if (rechargeBtn) {
        rechargeBtn.addEventListener('click', () => {
            alert('Función de recarga próximamente disponible');
        });
    }

    function verificarSesion() {
        const codigoValidado = sessionStorage.getItem('codeValidated');
        if (!codigoValidado) {
            window.location.href = './codigo.html';
            return false;
        }
        return true;
    }

    function inicializar() {
        if (!verificarSesion()) return;
        const datosUsuario = cargarDatosUsuario();
        if (datosUsuario) {
            actualizarHora();
            setInterval(actualizarHora, 60000);
            setTimeout(animarTransacciones, 500);
        }
    }

    inicializar();
});
