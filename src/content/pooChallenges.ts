import type { BilingualText } from "@/types";

export interface PooChallenge {
  slug: string;
  title: BilingualText;
  prompt: BilingualText;
  starter: string;
  tests: string;
}

export const pooChallenges: PooChallenge[] = [
  {
    slug: "como-nace",
    title: { es: "Corrige el nacimiento", en: "Fix the birth" },
    prompt: {
      es: "Este cliente no compila: falta un signo y __init__ intenta devolver el objeto. Déjalo de forma que Cliente(\"Ana\", 100) nazca con ese nombre y ese saldo, y que Cliente(\"Ana\") falle porque falta el saldo.",
      en: "This customer does not compile: a mark is missing and __init__ tries to return the object. Make Cliente(\"Ana\", 100) be born with that name and balance, and make Cliente(\"Ana\") fail because the balance is missing.",
    },
    starter: `class Cliente:
    def __init__(self, nombre, saldo)
        self.nombre = nombre
        self.saldo = saldo
        return self
`,
    tests: `
ana = Cliente("Ana", 100)
assert ana.nombre == "Ana", "el nombre no quedó en el objeto"
assert ana.saldo == 100, "el saldo no quedó en el objeto"
try:
    Cliente("Ana")
    raise AssertionError("sin saldo la creación debería fallar")
except TypeError:
    pass
`,
  },
  {
    slug: "no-toques-el-interior",
    title: { es: "Corrige el cobro", en: "Fix the charge" },
    prompt: {
      es: "Este programa sí compila, pero el algoritmo no cobra: el saldo nuevo se queda en una variable local. Haz que cobrar(30) deje el saldo en 70, que cobrar(1000) y cobrar(-5) devuelvan False y no muevan el saldo.",
      en: "This program does compile, but the algorithm does not charge: the new balance stays in a local variable. Make charge(30) leave the balance at 70, and make charge(1000) and charge(-5) return False without moving the balance.",
    },
    starter: `class Cliente:
    def __init__(self, nombre, saldo):
        self.nombre = nombre
        self._saldo = saldo

    def cobrar(self, precio):
        if precio <= 0 or precio > self._saldo:
            return False
        saldo = self._saldo - precio
        return True

    def ver_saldo(self):
        return self._saldo
`,
    tests: `
ana = Cliente("Ana", 100)
assert ana.cobrar(30) is True, "cobrar 30 debería poder"
assert ana.ver_saldo() == 70, "el saldo debería quedar en 70"
assert ana.cobrar(1000) is False, "mil no alcanza"
assert ana.ver_saldo() == 70, "un cobro rechazado no debe cambiar el saldo"
assert ana.cobrar(-5) is False, "un precio negativo no es un cobro"
assert ana.ver_saldo() == 70, "un precio negativo no debe subir el saldo"
`,
  },
  {
    slug: "herencia",
    title: { es: "Corrige el libro", en: "Fix the book" },
    prompt: {
      es: "Libro hereda de Producto, pero no llama al nacimiento del padre. Al pedir la ficha, Python dice que no existe el nombre. Haz que Libro(\"Python facil\", 40, \"Ada\") sea un Producto y que su ficha mencione el nombre, el autor y el precio.",
      en: "Book inherits from Product, but it does not call the parent's birth. Asking for the card makes Python say the name does not exist. Make Libro(\"Python facil\", 40, \"Ada\") a Product whose card mentions the name, the author, and the price.",
    },
    starter: `class Producto:
    def __init__(self, nombre, precio):
        self.nombre = nombre
        self.precio = precio

class Libro(Producto):
    def __init__(self, nombre, precio, autor):
        self.autor = autor

    def ficha(self):
        return f"{self.nombre} de {self.autor} cuesta {self.precio}"
`,
    tests: `
libro = Libro("Python facil", 40, "Ada")
assert isinstance(libro, Producto), "un libro también es un producto"
texto = libro.ficha()
assert "Python facil" in texto, "la ficha no dice el nombre"
assert "Ada" in texto, "la ficha no dice el autor"
assert "40" in texto, "la ficha no dice el precio"
`,
  },
  {
    slug: "la-misma-orden",
    title: { es: "Escribe el cobro", en: "Write the charge" },
    prompt: {
      es: "Completa el algoritmo. El libro cobra su precio. El curso cobra round(precio * 0.9): un curso de 100 aporta 90. El ticket suma lo que cada producto responde a cobrar, sin preguntar el tipo. Libro de 40 más curso de 100 deben totalizar 130.",
      en: "Finish the algorithm. The book charges its price. The course charges round(price * 0.9): a course of 100 contributes 90. The ticket adds what each product answers to charge, without asking the type. A book of 40 plus a course of 100 must total 130.",
    },
    starter: `class Producto:
    def __init__(self, nombre, precio):
        self.nombre = nombre
        self.precio = precio

    def cobrar(self):
        return self.precio

class Libro(Producto):
    pass

class Curso(Producto):
    def cobrar(self):
        pass

class Ticket:
    def __init__(self, productos):
        self.productos = productos

    def total(self):
        pass
`,
    tests: `
libro = Libro("Python facil", 40)
curso = Curso("POO", 100)
assert libro.cobrar() == 40, "el libro cobra su precio"
assert curso.cobrar() == 90, "el curso de 100 se cobra a 90"
assert Ticket([libro, curso]).total() == 130, "el ticket debe sumar 130"
`,
  },
];

export function pooChallengeFor(slug: string): PooChallenge | null {
  return pooChallenges.find((item) => item.slug === slug) ?? null;
}
