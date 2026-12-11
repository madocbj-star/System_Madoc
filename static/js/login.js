(() => {
    'use strict';

    const root = document.getElementById('madocLogin');
    if (!root) return;

    // Hay dos botones de encendido (lateral de vidrio y frente): los dos hacen lo mismo.
    const powerButtons = root.querySelectorAll('.power-button');
    const loginStage = document.getElementById('loginStage');
    const hint = document.getElementById('powerHint');
    const password = document.getElementById('password');
    const passwordToggle = document.getElementById('passwordToggle');
    const email = document.getElementById('correo');
    const dust = document.getElementById('lightDust');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bootDuration = reduceMotion ? 250 : 2100;

    let booting = false;
    let poweredOn = false;
    let bootTimer = null;
    let focusTimer = null;

    /* ---------- Polvo flotando dentro del haz de luz ---------- */
    if (dust && !reduceMotion) {
        for (let i = 0; i < 34; i++) {
            const speck = document.createElement('i');
            const size = 1.5 + Math.random() * 2.5;
            speck.style.left = (Math.random() * 100) + '%';
            speck.style.top = (10 + Math.random() * 85) + '%';
            speck.style.width = speck.style.height = size + 'px';
            speck.style.animationDuration = (6 + Math.random() * 8) + 's';
            speck.style.animationDelay = (-Math.random() * 12) + 's';
            dust.appendChild(speck);
        }
    }

    function setButtonsState(label, pressed) {
        powerButtons.forEach((btn) => {
            btn.setAttribute('aria-label', label);
            btn.setAttribute('aria-pressed', String(pressed));
        });
    }

    /* ---------- Encender ---------- */
    function powerOn() {
        if (booting || poweredOn) return;

        booting = true;
        root.classList.add('was-touched', 'is-booting');
        setButtonsState('Iniciando computador MADOC', true);
        hint.textContent = 'INICIANDO SISTEMA MADOC';

        bootTimer = window.setTimeout(() => {
            root.classList.remove('is-booting');
            root.classList.add('is-on');
            loginStage.setAttribute('aria-hidden', 'false');
            loginStage.inert = false;
            hint.textContent = 'SISTEMA LISTO';
            setButtonsState('Apagar computador MADOC', true);
            booting = false;
            poweredOn = true;

            focusTimer = window.setTimeout(() => {
                if (email) email.focus({ preventScroll: true });
            }, 550);
        }, bootDuration);
    }

    /* ---------- Apagar (como volver a jalar el cordón de la lámpara) ---------- */
    function powerOff() {
        if (!poweredOn) return;

        window.clearTimeout(focusTimer);
        root.classList.remove('is-on');
        loginStage.setAttribute('aria-hidden', 'true');
        loginStage.inert = true;
        if (document.activeElement && loginStage.contains(document.activeElement)) {
            document.activeElement.blur();
        }
        hint.textContent = 'SISTEMA APAGADO';
        setButtonsState('Encender computador System Madoc', false);
        poweredOn = false;
    }

    function togglePower() {
        if (booting) return;           // ignorar clicks mientras arranca
        if (poweredOn) powerOff();
        else powerOn();
    }

    // Los <button> ya responden a Enter y Espacio, no hace falta un keydown propio.
    powerButtons.forEach((btn) => btn.addEventListener('click', togglePower));

    /* ---------- Mostrar / ocultar contraseña ---------- */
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