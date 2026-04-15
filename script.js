let senhaUsu  = (prompt("Insira uma senha para o cadastro"));

let senhaConfirm = (prompt("Para fins de segurança insira a sua senha novamente:"));
if(senhaConfirm == senhaUsu){
        alert(`Acesso permitido`);

} else {
    alert(`Acesso negado, apagando todos os arquivos e contas`);
}