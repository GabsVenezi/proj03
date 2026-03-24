let nome = (prompt("Insira o seu nome:"));
let idade = Number(prompt("Insira a sua idade:"));
let cadastro = (prompt("tem cadastro? (sim ou nao"));
let autorizacaoespecial = (prompt("tem autorização especial? (sim ou não"));
let acompanhado = (prompt("está acompanhado? (sim ou nao)"))

//se possui cadastro
if (cadastro === "não"){
    alert ("acesso negado : usuario não cadastrado")
}

//caso possuir >= 18 anos e possui cadastro
if (idade >= 18 && cadastro === "sim"){
    alert ("acesso liberado");
}

if (idade < 18 || cadastro === "nao"){
    if (cadastro === "sim" && autorizacaoespecial === "sim" || acompanhado === "sim" ){
        alert ("acesso liberado pela autorização ou por estar acompanhado !")
    } else {
        alert ("acesso negado por não ter autorização ou não ter acompanhante !")
    }
}
    








