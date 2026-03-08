import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// EJERCICIO 1: Sistema de Cuenta Bancaria
class CuentaBancaria {
  private titular: string;
  private saldo: number;

  constructor(titular: string, saldoInicial: number) {
    this.titular = titular;
    this.saldo = saldoInicial >= 0 ? saldoInicial : 0;
  }

  depositar(monto: number): void {
    if (monto <= 0) {
      console.log("El monto a depositar debe ser positivo.");
      return;
    }
    this.saldo += monto;
    console.log(`Depósito realizado: $${monto}. Nuevo saldo: $${this.saldo}`);
  }

  retirar(monto: number): void {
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

  mostrarSaldo(): void {
    console.log(`Saldo actual de ${this.titular}: $${this.saldo}`);
  }
}

// EJERCICIO 2: Registro de Estudiantes
class Estudiante {
  private nombre: string;
  private edad: number;
  private nota: number;
  private carrera: string;

  constructor(nombre: string, edad: number, nota: number, carrera: string) {
    this.nombre = nombre;
    this.edad = edad > 0 ? edad : 0;
    this.nota = nota >= 0 && nota <= 10 ? nota : 0;
    this.carrera = carrera;
  }

  estadoAcademico(): string {
    return this.nota >= 6 ? "Aprobado" : "Reprobado";
  }

  esMayorDeEdad(): boolean {
    return this.edad >= 18;
  }

  mostrarInfo(): void {
    console.log(
      `Estudiante: ${this.nombre}, Edad: ${this.edad}, Nota: ${this.nota}, Carrera: ${this.carrera}, Estado: ${this.estadoAcademico()}, Mayor de edad: ${this.esMayorDeEdad()}`
    );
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
        const estudiantes: Estudiante[] = [];

        const registrarEstudiante = (i: number) => {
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