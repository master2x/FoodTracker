function validar(contraseña) {
    for (let i = 0; i < contraseña.length - 1; i++) {
        if (contraseña[i] === contraseña[i + 1] && !isNaN(contraseña[i])) {
            return {valido: false, mensaje: 'No puede haber números consecutivos'};
        }
    }
    
    if (contraseña.length < 8) {
        return {valido: false, mensaje: 'Tiene que tener mínimo 8 caracteres'};
    }
    
    if (!/[A-Z]/.test(contraseña)) {
        return {valido: false, mensaje: 'Tiene que tener una mayúscula'};
    }
    
    if (!/[a-z]/.test(contraseña)) {
        return {valido: false, mensaje: 'Tiene que tener una minúscula'};
    }
    
    if (!/[^a-zA-Z0-9\s]/.test(contraseña)) {
        return {valido: false, mensaje: 'Tiene que tener un carácter especial'};
    }
    
    return {valido: true};
}

function mostrarError(mensaje) {
    const mensajeDiv = document.getElementById('mensajeError');
    if (mensajeDiv) {
        mensajeDiv.textContent = mensaje;
        mensajeDiv.classList.remove('d-none');
        mensajeDiv.scrollIntoView({behavior: 'smooth', block: 'nearest'});
    } else {
        alert(mensaje); 
    }
}

function ocultarError() {
    const mensajeDiv = document.getElementById('mensajeError');
    if (mensajeDiv) {
        mensajeDiv.classList.add('d-none');
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    
    if (!form) {
        console.error('No se encontró el formulario con ID "loginForm"');
        return;
    }
    
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        
        ocultarError();
        
        const usernameField = document.getElementById('usuario');
        const passwordField = document.getElementById('password');
        
        if (!usernameField || !passwordField) {
            console.error('No se encontraron los campos de usuario o contraseña');
            return;
        }
        
        let username = usernameField.value.trim();
        let contraseña = passwordField.value;
        
        if (username === '' || contraseña === '') {
            mostrarError('Por favor, completa todos los campos');
            return;
        }
        
        let resultado = validar(contraseña);
        if (!resultado.valido) {
            mostrarError(resultado.mensaje);
            return;
        }
        
        console.log('Login exitoso - Redirigiendo...');
        window.location.href = './Views/index.html';
    });
});