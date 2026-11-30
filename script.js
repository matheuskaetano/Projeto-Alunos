
let alunos = [];

let formulario = document.getElementById("formulario");
let listaAlunos = document.getElementById("listaAlunos");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value;       
    let idade = Number(document.getElementById("idade").value);
    let turma = document.getElementById("turma").value;
    let nota1 = Number(document.getElementById("nota1").value);
    let nota2 = Number(document.getElementById("nota2").value);
    let mensagem = document.getElementById("mensagem");

    if (nome == "" || idade == "" || turma == "" || nota1 == "" || nota2 == "") {
        mensagem.textContent = "Preencha todos os campos!";
        return;
    }

    if (idade <= 0 || nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
        mensagem.textContent = "Os valores estam errados, verifique";
        return;
    }

    mensagem.textContent = "";

    let media = (nota1 + nota2) / 2;
    let situacao;

    if (media >= 7) {
        situacao = "Aprovado";
    } else {
        situacao = "Reprovado";
    }

    let aluno = {
        nome: nome,
        idade: idade,
        turma: turma,
        nota1: nota1,
        nota2: nota2,
        media: media,
        situacao: situacao
    };

    alunos.push(aluno);

    mostrarAlunos();
    atualizarResumo();

    formulario.reset();
});

function mostrarAlunos() {
    listaAlunos.textContent = "";

    document.getElementById("listaVazia").style.display = "none";

    alunos.forEach(function(aluno, indice) {
        let linha = document.createElement("tr");

        if (aluno.situacao == "Aprovado") {
            linha.classList.add("aprovado");
        } else {
            linha.classList.add("reprovado");
        }

        let dados = [
            aluno.nome,
            aluno.idade,
            aluno.turma,
            aluno.nota1,
            aluno.nota2,
            aluno.media.toFixed(1),
            aluno.situacao
        ];

        dados.forEach(function(dado) {
            let coluna = document.createElement("td");
            coluna.textContent = dado;
            linha.appendChild(coluna);
        });

        let colunaAcao = document.createElement("td");
        let botao = document.createElement("button");

        botao.textContent = "Remover";
        botao.classList.add("remover");

        botao.addEventListener("click", function() {
            alunos.splice(indice, 1);
            mostrarAlunos();
            atualizarResumo();
        });

        colunaAcao.appendChild(botao);
        linha.appendChild(colunaAcao);

        listaAlunos.appendChild(linha);
    });

    if (alunos.length == 0) {
        document.getElementById("listaVazia").style.display = "block";
    }
}

function atualizarResumo() {
    let aprovados = 0;
    let reprovados = 0;

    alunos.forEach(function(aluno) {
        if (aluno.situacao == "Aprovado") {
            aprovados++;
        } else {
            reprovados++;
        }
    });

    document.getElementById("total").textContent = alunos.length;
    document.getElementById("aprovados").textContent = aprovados;
    document.getElementById("reprovados").textContent = reprovados;
}
