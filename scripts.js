/*const guest = document.getElementById("guest-2")
  console.log(guest)*/

/*const { createElement } = require("react")*/

  /*const selctClass = document.getElementsByClassName("guest")
  console.log(selctClass.item(0))*/
 /*
  const manipularElement = document.querySelector("#guest-1 span")

  console.log(manipularElement.textContent)
  manipularElement.textContent = "JOHNATAS MICHAELL"*/

 /* const input = document.querySelector("#name")
  input.classList.add("input-error")*/
/*
const guest = document.querySelector("ul")
const newGuest = document.createElement("li")
newGuest.classList.add("guest")
const guestName = document.createElement("span")
 guestName.textContent = "john"

newGuest.append(guestName)

guest.append(newGuest)
*/

//const input = document.querySelector("input")
/*input.setAttribute("disabled",true)*/
/*
window.addEventListener("load", () =>{
  console.log("A pagina foi carregada !")
})

addEventListener("click",(e)=>{
  e.preventDefault()
  //console.log(e)
  console.log(e.target.textContent)
})*/
const ul = document.querySelector("ul")
ul.addEventListener("scroll",(event)=>{
 if(ul.scrollTop > 300){
  //console.log("fim da lista jogador !")
  ul.scrollTo({
    top: 0,
  })
 }
})