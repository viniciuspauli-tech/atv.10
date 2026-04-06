document.getElementById("formadocao").addEventListener("submit", fuction (e) {
e.preventdefault();

let nome = document.getElementById("nome").value;
let email = document.getElementById("email").value;
let moradia = document.getElementById("moradia").value;
let quintal = document.getElementById('input[name="quintal"]:checked');

if(nome.length < 3 ) return alert ("nome invelido");

document.getElementById("resultado").innerHTML = "cadastro realizado com sucesso!<br> + "nome:" + nome;







})