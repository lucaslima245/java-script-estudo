
//const cursos = ['html', 'css', 'javascript', 'php','react']

//cursos.map ((el, i) => {
  //  console.log("curso: "+el + " - posicao do curso: " +i)
//})

let el = document.getElementsByTagName("div")

el =[...el]
el.map((a,b) => {
    console.log(a)
    a.innerHTML = "cfb cursos"
})

console.log(el)

