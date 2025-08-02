let valorHora = Number(prompt("Ingrese el valor de la hora: "));
let cantidadHoras = Number(prompt("Ingrese la cantidad de horas laboradas: "));

function calcularSalarioNeto() {
    if (cantidadHoras > 44) {
        return 44 * valorHora;
    } else {
        return valorHora * cantidadHoras;
    }
};

function cantidadHorasExtras() {
    if(cantidadHoras > 44) {
        return cantidadHoras - 44
    } else {
        return 0;
    }
};

function calcularValorHorasExtras() {
    return valorHora * 1.25 * cantidadHorasExtras
};

let salarioNeto = calcularSalarioNeto();
let cantidadHorasExtras = cantidadHorasExtras();
