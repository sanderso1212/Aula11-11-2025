// criamos variaveis para armazena o valor em que digitamos no formulario
let email = document.querySelector("#exampleinputEmail")
let senha = document.querySelector("#exampleInputPassword1")
let login = document.querySelector("#login")

// banco de dados fake
let emaillBanco = "sanderson@gmail.com"
let senhaBanco  = "12122007"
login.addEventListener("click", (e)=>{
e.preventDefault();

if(email.value === emaillBanco && senha. vale === senhaBanco)
{
    alert("Acsso permitido")
}else{
    console.log(email.value,senha.value)
  alert("Acesso negado")
}
})