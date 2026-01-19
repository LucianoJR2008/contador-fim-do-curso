
const finalData = new Date ("2026-01-27T17:30:00")

function atuolizarContador(){
const agora = new Date()
const diferenca = finalData - agora 



if(diferenca <= 0){
document.getElementById("contador").innerHTML = "Acabou!!"
return;

}

const dias = Math.floor(diferenca / (1000*60*60*24))
const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
 const segundos = Math.floor((diferenca / 1000) % 60);


 document.getElementById("tempo").innerHTML = `${dias}d ${horas}h ${minutos}min ${segundos}s`


}

setInterval(atuolizarContador,1000)
atuolizarContador()