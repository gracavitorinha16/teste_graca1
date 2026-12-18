
const formulario = document.getElementById("formTroca");
const tabela = document.getElementById("tabelaSolicitacoes");
const mensagem = document.getElementById("mensagemSucesso");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const diaAtual = document.getElementById("diaAtual").value;
    const horarioAtual = document.getElementById("horarioAtual").value;
    const disciplina = document.getElementById("disciplina").value.trim();
    const novoDia = document.getElementById("novoDia").value;
    const novoHorario = document.getElementById("novoHorario").value;
    const pessoa = document.getElementById("pessoa").value.trim();

    if (
        diaAtual === "" ||
        horarioAtual === "" ||
        disciplina === "" ||
        novoDia === "" ||
        novoHorario === "" ||
        pessoa === ""
    ) {
        alert("Preencha todos os campos obrigatórios!");
        return;
    }

    if (
        diaAtual === novoDia &&
        horarioAtual === novoHorario
    ) {
        alert("O novo horário deve ser diferente do horário atual!");
        return;
    }

    const novaLinha = tabela.insertRow();

    novaLinha.insertCell(0).textContent = disciplina;

    novaLinha.insertCell(1).textContent =
        diaAtual + " - " + horarioAtual;

    novaLinha.insertCell(2).textContent =
        novoDia + " - " + novoHorario;

    novaLinha.insertCell(3).textContent = pessoa;

    novaLinha.insertCell(4).textContent = "Pendente";

    formulario.reset();

    mensagem.hidden = false;

    mensagem.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

formulario.addEventListener("reset", function() {
    mensagem.hidden = true;
});
