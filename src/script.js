const email = document.getElementsByName('email');
const senha = document.getElementsByName('password');
const bttEntrar = document.getElementById('bttEntrar');

const campos = [
    {id: 'email',
    type:'email',
    placeholder: 'E-mail',
    name: 'email',
    },
    {id:'senha',
    type:'password',
    name:'password',
    placeholder:'Senha',
    },
]

const usuarios = [
    {email: 'larip989@gmail.com', senha: 'larilaroca'},
    {email: 'brasilbarretothaiara@gmail.com', senha: '12345'},
    {email: 'clhilario@gmail.com', senha: '12345'},
    {email: 'laisasad99@gmail.com', senha: '12345'},
    {email: 'soutolucas27@gmail.com', senha: '12345'},
    {email: 'sofia.videira2016@gmail.com', senha: '12345'},
];

function criarCampo(campos){
    const idAttr =  campos.id ? `id="${campos.id}"` : '';
    const nameAttr =  campos.name ? `name="${campos.name}"` : '';
    const placeholderAttr = campos.placeholder ? `placeholder="${campos.placeholder}"` : '';

    return `
    <div class="">
    ${
        campos.label ? `<label class="" ${
            campos.id ? `for="${campos.id}"` : ''
        }>${campos.label}${
            campos.required
            ? '<span class="">*</span>'
            : ''
        }</label>`
        : ''
    }
    
    <div class="">
    <input 
    type="${campos.type}"
    class="${campos.className}"
    placeholder="${campos.placeholder}"
    ${idAttr}
    ${nameAttr}
    />
    </div>
    </div>`;

}   

function validacao(){
    const email = InputEmail.value.trim();
    const senha = inputSenha.value;
}








const form = document.getElementById('login');
form.innerHTML = campos.map(criarCampo).join('');