
(() => {
    'use strict';

    const root = document.getElementById('madocLogin');
    if (!root) return;

    const powerButton = document.getElementById('powerButton');
    const loginStage = document.getElementById('loginStage');
    const hint = document.getElementById('powerHint');
    const password = document.getElementById('password');
    const passwordToggle = document.getElementById('passwordToggle');
    const email = document.getElementById('correo');
    const bootDuration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 250 : 2100;

    let booting = false;
    let poweredOn = false;

    function powerOn() {
        if (booting || poweredOn) return;

        booting = true;
        powerButton.disabled = true;
        powerButton.setAttribute('aria-label', 'Iniciando computador MADOC');
        root.classList.add('is-booting');
        hint.textContent = 'INICIANDO SISTEMA MADOC';

        window.setTimeout(() => {
            root.classList.remove('is-booting');
            root.classList.add('is-on');
            loginStage.setAttribute('aria-hidden', 'false');
            loginStage.inert = false;
            hint.textContent = 'SISTEMA LISTO';
            powerButton.setAttribute('aria-label', 'Computador encendido');
            booting = false;
            poweredOn = true;

            window.setTimeout(() => {
                if (email) email.focus({ preventScroll: true });
            }, 550);
        }, bootDuration);
    }

    powerButton.addEventListener('click', powerOn);

    powerButton.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            powerOn();
        }
    });

    if (passwordToggle && password) {
        passwordToggle.addEventListener('click', () => {
            const show = password.type === 'password';
            password.type = show ? 'text' : 'password';

            passwordToggle.setAttribute(
                'aria-label',
                show ? 'Ocultar contraseña' : 'Mostrar contraseña'
            );

            passwordToggle.innerHTML = show
                ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 6.2A9.8 9.8 0 0 1 12 6c6.1 0 9.5 6 9.5 6a15 15 0 0 1-3 3.5M6.2 6.2C3.8 7.7 2.5 12 2.5 12s3.4 6 9.5 6c1.2 0 2.3-.2 3.2-.6"/></svg>'
                : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.7"/></svg>';
        });
    }

    // Si Flask devuelve un mensaje de validación, mostrar el formulario directamente.
    if (root.querySelector('.login-alert')) powerOn();
})();
