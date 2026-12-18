const usuarioFixo = "professor";
const senhaFixa = "123456";

document.getElementById("formLogin").addEventListener("submit", function(event) {

    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");

    if (usuario === usuarioFixo && senha === senhaFixa) {

        mensagem.style.color = "green";
        mensagem.textContent = "Login realizado com sucesso!";

        setTimeout(function() {
            window.location.href = "index.html";
        }, 1000);

    } else {

        mensagem.style.color = "red";
        mensagem.textContent = "Usuário ou senha incorretos!";

    }

});
