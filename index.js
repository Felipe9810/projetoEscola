let usuarios = [
    {
        nome:"Felipe Marinho",
        email:"felipe.marinho.lima@hotmail.com",
        senha:"1234",
        }, 
        
        {
        nome:"yasmim",
        email:"yasmin@hotmail.com",
        senha:"5678",

        },

        {
         nome:"mario",
         email:"mario@hotmail.com",
         senha:"9102",
        }, 

        {

        }
]



function login(){
const email = document.getElementById("email").value
const password = document.getElementById("password").value

console.log(email)
console.log(password)

if (email==="felipe.marinho.lima@hotmail.com" && password === "123456") {
    alert("login efetuado com sucesso")
    window.location.href = "/dashboard.html"
} else {
    alert("email ou senha incorretos")
}

}