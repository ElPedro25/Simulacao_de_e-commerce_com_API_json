//conectar com a API utilizando Fetch

fetch('dados.json').then(resposta => resposta.json()).then(corpo => {
    console.log(corpo)


    document.getElementById('imagem').innerHTML = corpo.image
    document.getElementById('nome').innerHTML = corpo.name
    document.getElementById('estilo').innerHTML = corpo.style
    document.getElementById('preco').innerHTML = corpo.price
    
    
})

//Colocar mensagem com alert

function compra1() {
        alert("Você comprou o disco da Galinha Pintadinha2, Obrigado pela preferência!!" )
    }


//Repetir o mesmo para os outros produtos


fetch('dados.json').then(resposta => resposta.json()).then(corpo => {
    console.log(corpo)


    document.getElementById('imagem2').innerHTML = corpo.image2
    document.getElementById('nome2').innerHTML = corpo.name2
    document.getElementById('estilo2').innerHTML = corpo.style2
    document.getElementById('preco2').innerHTML = corpo.price2
    
    
    
})

function compra2 () {
        alert("Você comprou o disco da Galinha Pintadinha2, Obrigado pela preferência!!" )
}

fetch('dados.json').then(resposta => resposta.json()).then(corpo => {
    console.log(corpo)


    document.getElementById('imagem3').innerHTML = corpo.image3
    document.getElementById('nome3').innerHTML = corpo.name3
    document.getElementById('estilo3').innerHTML = corpo.style3
    document.getElementById('preco3').innerHTML = corpo.price3
    
})

function compra3() {
        alert("Você comprou o disco da Galinha Pintadinha2, Obrigado pela preferência!!" )
}