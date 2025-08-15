const btndd = document.getElementById("calculo")
const anonascimento = document.getElementById("data")
const resposta = document.getElementById("resposta")

btndd.addEventListener("click", function() {
    if(!anonascimento.value) {
        resposta.textContent = "Data inválida";
        return;
    }
     const datdeaniversario = new Date(anonascimento.value);
     const hoje =  new Date();
     let idade = hoje.getFullYear() - datdeaniversario.getFullYear();
     const mes = hoje.getMonth() - datdeaniversario.getMonth();
     if (mes <0 || (mes === 0 && hoje.getDate() < datdeaniversario.getDate())) {
        idade--;
     }
     resposta.textContent = `Você tem ${idade} anos.`
});