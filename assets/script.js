// Función que calcula la propina
function calcularPropina(montoCuenta, porcentajePropina) {
  const propina = montoCuenta * (porcentajePropina / 100);
  return propina;
}

// Captura de datos del usuario
const montoCuenta = parseFloat(prompt("Ingrese el monto total de la cuenta:"));
const porcentajePropina = parseFloat(prompt("Ingrese el porcentaje de propina:"));

// Invocación de la función
const montoPropina = calcularPropina(montoCuenta, porcentajePropina);

// Cálculo del total a pagar
const totalPagar = montoCuenta + montoPropina;

// Presentación de resultados
console.log("--- Resumen de la Cuenta ---");
console.log("Monto de la cuenta: $" + montoCuenta);
console.log("Propina (" + porcentajePropina + "%): $" + montoPropina);
console.log("Total a pagar: $" + totalPagar);
