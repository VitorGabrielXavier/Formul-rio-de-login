const bancoDeDados = [
    { name: "Nadia", last: "Jacobson", email: "exemple@gmail.com", password: "1234", },
    { name: "Nadia", last: "Jacobson", email: "exemple@gmail.com", password: "4321", },
    { name: "Nadia", last: "Jacobson", email: "exemple@gmail.com", password: "5678", },
    { name: "Nadia", last: "Jacobson", email: "exemple@gmail.com", password: "8765", },
    { name: "Nadia", last: "Jacobson", email: "exemple@gmail.com", password: "9009", },
];

const inputEmail = document.querySelector("#iemail");
const inputPassword = document.querySelector("#ipassword");
const button = document.querySelector("#ibtn-continuar");

let limitChances = 3;

function validCredentials(email, password) {
    for (let i = 0; i < bancoDeDados.length; i++) {
        const user = bancoDeDados[i];

        if (email === user.email && password === user.password) {
            return true;
        }
    }
    return false;
}

function validate(email, password) {
    if (!validCredentials(email, password)) {
        alert("Erro: Email ou senha incoreto");
        errorLimit();
        return;
    }
    alert("login com sucesso");
}

function errorLimit() {
    limitChances--;

    if (limitChances <= 0) {
        alert(`Usuario bloqueado. Volte novamente mais tarde`);

        button.disabled = true;
        button.value = "Bloqueado";

        setTimeout(() => {
            button.disabled = false;
            button.value = "Continuar";

            limitChances = 3;
        }, 100000);
        return;
    }
    alert(`Restão ${limitChances} tentativas`);
}

function inputValues() {
    validate(inputEmail.value, inputPassword.value);
}

button.addEventListener("click", inputValues);
    