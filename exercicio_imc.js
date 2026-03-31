let altura =1.95;
let peso = 104;

let imc=(peso / (altura * altura));
console.log("IMC é: " + imc.toFixed(2));

if (imc <=18.5){
    console.log("Abaixo do Peso")
} else if (imc<24.5){
    console.log("Peso Normal")
} else {(imc>24.5)
    console.log("OBESO")
}