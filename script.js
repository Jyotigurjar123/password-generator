let input = document.querySelector("#password");
let generatebtn = document.querySelector("#generate")


let a = document.querySelector("#o1");
let b = document.querySelector("#o2");
let c = document.querySelector("#o3");
let d = document.querySelector("#o4");
let e = document.querySelector("#o5");

let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let lowercase = "abcdefghijklmnopqrstuvwxyz"
let no = "0123456789"
let special = "!@#$%^&*():;<>.,?/|[]{}~`"


let password ;


generatebtn.addEventListener("click", () => {

  let pass = "";


  if (a.checked) {
    pass += no
  }
  if (b.checked) {
    pass += uppercase
  }
  if (c.checked) {
    pass += lowercase
  }
  if (d.checked) {
    pass += special
  }

  if (pass === 0) {
    alert("select at least one option");
    return;
  }

  password = "";

  for(let i=0; i<=8; i++){
    let code = Math.floor(Math.random()*pass.length)
    password+=pass.charAt(code)
  }

  input.value = password
 


})

