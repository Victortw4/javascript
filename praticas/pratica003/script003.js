function carregar() {
    var msg = document.getElementById("msg")
    var img = document.getElementById("imagem")

    var data = new Date()
    //var hora = data.getHours()
    var hora = 15

    msg.innerHTML = `Agora são ${hora} horas.`

    if (hora >= 0 && hora < 12) {
        img.src = "imagens/manha.png"
        imagem.className = "manha"
        document.body.style.background = "#F2A950"
    } else if (hora >= 12 && hora < 18) {
        img.src = "imagens/tarde.png"
        imagem.className = "tarde"
        document.body.style.background = "#D9C5A0"
    } else {
        img.src = "imagens/noite.png"
        imagem.className = "noite"
        document.body.style.background = "#3A3539"
    }
}
