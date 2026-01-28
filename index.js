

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