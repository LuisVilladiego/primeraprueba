// @ts-nocheck
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { pooChallenges } from "@/content/pooChallenges";

const solutions: Record<string, string> = {
  "como-nace": `class Cliente:
    def __init__(self, nombre, saldo):
        self.nombre = nombre
        self.saldo = saldo
`,
  "no-toques-el-interior": `class Cliente:
    def __init__(self, nombre, saldo):
        self.nombre = nombre
        self._saldo = saldo

    def cobrar(self, precio):
        if precio <= 0 or precio > self._saldo:
            return False
        self._saldo = self._saldo - precio
        return True

    def ver_saldo(self):
        return self._saldo
`,
  "herencia": `class Producto:
    def __init__(self, nombre, precio):
        self.nombre = nombre
        self.precio = precio

class Libro(Producto):
    def __init__(self, nombre, precio, autor):
        super().__init__(nombre, precio)
        self.autor = autor

    def ficha(self):
        return f"{self.nombre} de {self.autor} cuesta {self.precio}"
`,
  "la-misma-orden": `class Producto:
    def __init__(self, nombre, precio):
        self.nombre = nombre
        self.precio = precio

    def cobrar(self):
        return self.precio

class Libro(Producto):
    pass

class Curso(Producto):
    def cobrar(self):
        return round(self.precio * 0.9)

class Ticket:
    def __init__(self, productos):
        self.productos = productos

    def total(self):
        return sum(producto.cobrar() for producto in self.productos)
`,
};

function run(code: string, tests: string): { ok: boolean; error: string } {
  try {
    execFileSync("python3", ["-c", `${code}\n${tests}`], { stdio: "pipe" });
    return { ok: true, error: "" };
  } catch (error) {
    const stderr = error instanceof Error && "stderr" in error ? String((error as { stderr?: Buffer }).stderr) : String(error);
    return { ok: false, error: stderr };
  }
}

describe("prácticas de código del curso de POO", () => {
  it("cubre las cuatro últimas lecciones", () => {
    expect(pooChallenges.map((item) => item.slug)).toEqual([
      "como-nace",
      "no-toques-el-interior",
      "herencia",
      "la-misma-orden",
    ]);
  });

  for (const challenge of pooChallenges) {
    it(`${challenge.slug}: el código inicial no pasa y la solución sí`, () => {
      expect(run(challenge.starter, challenge.tests).ok, challenge.slug).toBe(false);
      const fixed = run(solutions[challenge.slug], challenge.tests);
      expect(fixed.error, challenge.slug).toBe("");
      expect(fixed.ok).toBe(true);
    });
  }
});
