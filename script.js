let altPessoa = Number(prompt("Qual a sua altura em metros?"));

if(isNaN(altPessoa)) {
    alert("Não é um número");
} else {

    if(altPessoa >= 1.40){
        alert(`Você tem altura suficiente para entrar no brinquedo!`);

} else {
    alert(`Você não tem altura suficiente para entrar no brinquedo`);
}
}