
let Lado = 15; //Definimos la medida del lado de nuestro cubo

//let calculaArea = (Lado) => { //Creamos la función (Es una arrow Function) para calcular el Area y recibimos como parametro el lado el cubo
function calculaArea(Lado){ //Creamos una función común y corriente para calcular el Area
    return 6 * (Lado * Lado); // Calculamos el area del cubo y la retornamos

}

//let CalculaVolumen = (Lado) => { //Creamos la función(Es una arrow function) para calcular el Volumen y recibimos como parametro el lado el cubo
function CalculaVolumen(Lado){ //Creamos una función común y corriente para Calcular el Volumen
    return Lado * Lado * Lado;//Calculamos el volumen del cubo y la retornamos

} 

let VolCubo = `El Volumen de nuestro cubo es: ${CalculaVolumen(Lado)} cm3`; //Asignamos el valor del volumen del cubo y aplicamos Template String para concartenar texto
let AreaCubo = `El Area de nuestro cubo es: ${calculaArea(Lado)} cm2`; //Asignamos el valor del area del cubo y aplicamos Template String para concatenar texto


console.log(VolCubo); //La imprimimos en consola
console.log(AreaCubo); //La imprimimos en consola
