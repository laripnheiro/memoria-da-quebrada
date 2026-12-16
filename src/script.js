const campos = [
    {
        id: 'email',
        type: 'email',
        placeholder: 'E-mail',
        name: 'email',
        label: 'E-mail',
        required: true
    },
    {
        id: 'senha',
        type: 'password',
        placeholder: 'Senha',
        name: 'password',
        label: 'Senha',
        required: true
    }
];

const usuarios = [
    { email: 'larip989@gmail.com', senha: 'larilaroca' },
    { email: 'brasilbarretothaiara@gmail.com', senha: '12345' },
    { email: 'clhilario@gmail.com', senha: '12345' },
    { email: 'laisasad99@gmail.com', senha: '12345' },
    { email: 'soutolucas27@gmail.com', senha: '12345' },
    { email: 'sofia.videira2016@gmail.com', senha: '12345' }
];

function criarCampo(campo) {
    const idAttr          = campo.id ? `id="${campo.id}"` : '';
    const nameAttr        = campo.name ? `name="${campo.name}"` : '';
    const placeholderAttr = campo.placeholder ? `placeholder="${campo.placeholder}"` : '';
    const requiredAttr    = campo.required ? 'required' : '';
    const classe          = campo.className || 'form-control';

    const labelHtml = campo.label
        ? `<label class="form-label" ${campo.id ? `for="${campo.id}"` : ''}>
               ${campo.label}${campo.required ? '<span class="obrigatorio">*</span>' : ''}
           </label>`
        : '';

    return `
        <div class="mb-3 campo">
            ${labelHtml}
            <input
                type="${campo.type}"
                class="${classe}"
                ${idAttr}
                ${nameAttr}
                ${placeholderAttr}
                ${requiredAttr}
            >
            <small class="erro" id="erro-${campo.id}"></small>
        </div>
    `;
}

const form = document.getElementById('login');

form.innerHTML = campos.map(criarCampo).join('') + `
    <button class="btn btn-primary w-100" type="submit" id="bttEntrar" >Entrar</button>
`;

const inputEmail = document.getElementById('email');
const inputSenha = document.getElementById('senha');
const bttEntrar  = document.getElementById('bttEntrar');
const erroEmail  = document.getElementById('erro-email');
const erroSenha  = document.getElementById('erro-senha');

function validar() {
    let valido = true;

    erroEmail.textContent = '';
    erroSenha.textContent = '';
    inputEmail.classList.remove('is-invalid');
    inputSenha.classList.remove('is-invalid');

    const email = inputEmail.value.trim();
    const senha = inputSenha.value;

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === '') {
        erroEmail.textContent = 'Digite seu e-mail.';
        inputEmail.classList.add('is-invalid');
        valido = false;
    } else if (!regexEmail.test(email)) {
        erroEmail.textContent = 'E-mail inválido.';
        inputEmail.classList.add('is-invalid');
        valido = false;
    }

    if (senha === '') {
        erroSenha.textContent = 'Digite sua senha.';
        inputSenha.classList.add('is-invalid');
        valido = false;
    }

    return valido;
}

function fazerLogin() {
    if (!validar()) return;

    const email = inputEmail.value.trim().toLowerCase();
    const senha = inputSenha.value;

    const usuario = usuarios.find(u => u.email === email && u.senha === senha);

    if (usuario) {
        sessionStorage.setItem('usuarioLogado', usuario.email);
        window.location.href = 'perfil.html';
    } else {
        erroSenha.textContent = 'E-mail ou senha incorretos.';
        inputSenha.classList.add('is-invalid');
    }
}

bttEntrar.addEventListener('click', fazerLogin);

form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        fazerLogin();
    }
});





 const campoFoto = document.getElementById('foto');
const fotoPreview = document.getElementById('foto-preview');
const fotoMenu = document.getElementById('foto-perfil-menu');

campoFoto.addEventListener('change', function () {

    const arquivo = campoFoto.files[0];

    if (arquivo) {
        const leitor = new FileReader();

        leitor.onload = function () {
            fotoPreview.src = leitor.result;
            fotoMenu.src = leitor.result;
        };

        leitor.readAsDataURL(arquivo);
    }

});