"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
// EJERCICIO 1: Sistema de Cuenta Bancaria
class CuentaBancaria {
    constructor(titular, saldoInicial) {
        this.titular = titular;
        this.saldo = saldoInicial >= 0 ? saldoInicial : 0;
    }
    depositar(monto) {
        if (monto <= 0) {
            console.log("El monto a depositar debe ser positivo.");
            return;
        }
        this.saldo += monto;
        console.log(`Depósito realizado: $${monto}. Nuevo saldo: $${this.saldo}`);
    }
    retirar(monto) {
        if (monto <= 0) {
            console.log("El monto a retirar debe ser positivo.");
            return;
        }
        if (monto > this.saldo) {
            console.log("Fondos insuficientes para realizar el retiro.");
            return;
        }
        this.saldo -= monto;
        console.log(`Retiro realizado: $${monto}. Nuevo saldo: $${this.saldo}`);
    }
    mostrarSaldo() {
        console.log(`Saldo actual de ${this.titular}: $${this.saldo}`);
    }
}
// EJERCICIO 2: Registro de Estudiantes
class Estudiante {
    constructor(nombre, edad, nota, carrera) {
        this.nombre = nombre;
        this.edad = edad > 0 ? edad : 0;
        this.nota = nota >= 0 && nota <= 10 ? nota : 0;
        this.carrera = carrera;
    }
    estadoAcademico() {
        return this.nota >= 6 ? "Aprobado" : "Reprobado";
    }
    esMayorDeEdad() {
        return this.edad >= 18;
    }
    mostrarInfo() {
        console.log(`Estudiante: ${this.nombre}, Edad: ${this.edad}, Nota: ${this.nota}, Carrera: ${this.carrera}, Estado: ${this.estadoAcademico()}, Mayor de edad: ${this.esMayorDeEdad()}`);
    }
}
// Ingreso de datos
rl.question("Ingrese el nombre del titular: ", (titular) => {
    rl.question("Ingrese el saldo inicial: ", (saldoStr) => {
        const saldoInicial = parseFloat(saldoStr);
        const cuenta = new CuentaBancaria(titular, saldoInicial);
        rl.question("Ingrese el monto a depositar: ", (depositoStr) => {
            cuenta.depositar(parseFloat(depositoStr));
            rl.question("Ingrese el monto a retirar: ", (retiroStr) => {
                cuenta.retirar(parseFloat(retiroStr));
                cuenta.mostrarSaldo();
                console.log("\nEJERCICIO 2");
                const estudiantes = [];
                const registrarEstudiante = (i) => {
                    if (i >= 3) {
                        console.log("\nListado de estudiantes:");
                        estudiantes.forEach((est) => est.mostrarInfo());
                        rl.close();
                        return;
                    }
                    rl.question(`\nIngrese el nombre del estudiante ${i + 1}: `, (nombre) => {
                        rl.question("Ingrese la edad: ", (edadStr) => {
                            rl.question("Ingrese la nota (0-10): ", (notaStr) => {
                                rl.question("Ingrese la carrera: ", (carrera) => {
                                    const edad = parseInt(edadStr);
                                    const nota = parseFloat(notaStr);
                                    const estudiante = new Estudiante(nombre, edad, nota, carrera);
                                    estudiantes.push(estudiante);
                                    registrarEstudiante(i + 1);
                                });
                            });
                        });
                    });
                };
                registrarEstudiante(0);
            });
        });
    });
});
//# sourceMappingURL=index.js.map