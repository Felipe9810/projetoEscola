const cep = document.getElementById("cep").value
const logradouro = document.getElementById("logradouro")
const bairro = document.getElementById("bairro")
const localidade = document.getElementById("localidade")
const uf = document.getElementById("uf")
const button = document.getElementById("cadastrar")

console.log(cep)

cep.onblur = async function (){
    cep.value

    if(cep.length !== 8) return

try {
       
 const response = fetch('https://viacep.com.br/ws/${cep}/json/')
 const dados = await response.json() 
console.log(dados)

 } catch (error) {
    console.error(error)    
 }
}