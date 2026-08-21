var agora = new Date()
var hora = agora.getHours()
var dia = agora.getDate()
var mes = agora.getMonth()
var ano = agora.getFullYear()

if (hora < 12) {
    console.log("Bom dia!")
} else if (hora <= 18) {
    console.log("Boa tarde!")
} else {
    console.log("Boa noite!")
}

console.log(`Agora são exatamente ${hora} horas, do dia ${dia} do mês ${mes + 1} de ${ano}.`)