let titulo = document.querySelector("h1")
console.log(titulo);

titulo.classList.add("rojo")

titulo.classList.remove("rojo")

//criando tags dentro do dom

let div = document.createElement("div")

//inserir na pagina 

let body = document.querySelector("body")
body.appendChild(div)

// escrever dentro das tags


div.innerHTML = ` <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Reprehenderit, ipsum!</p>`

let p = document.createElement("p")
 
div.appendChild(p)

p.innerText="Lorem ipsum dolor sit amet consectetur, adipisicing elit. Reprehenderit, ipsum"

function mudartexto() {
 
    let p = document.querySelector("p")
    p.classList.toggle("rojo")

}