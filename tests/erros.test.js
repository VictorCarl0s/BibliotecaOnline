import assert from "assert";
import { Biblioteca } from "../src/biblioteca.js";

const biblioteca = new Biblioteca();
const usuario = biblioteca.cadastrarUsuario("Carlos");
const l1 = biblioteca.cadastrarLivro("Livro 1");
const l2 = biblioteca.cadastrarLivro("Livro 2");
const l3 = biblioteca.cadastrarLivro("Livro 3");
const l4 = biblioteca.cadastrarLivro("Livro 4");

biblioteca.emprestarLivro(usuario, l1);
biblioteca.emprestarLivro(usuario, l2);
biblioteca.emprestarLivro(usuario, l3);

let erroLimite = false;
try {
  biblioteca.emprestarLivro(usuario, l4);
} catch (e) {
  erroLimite = true;
  assert.strictEqual(e.message, "Usuário já possui o limite de 3 livros!");
}
assert.strictEqual(erroLimite, true, "Deve lançar erro ao ultrapassar limite de livros");

const usuario2 = biblioteca.cadastrarUsuario("Ana");
let erroEmprestado = false;
try {
  biblioteca.emprestarLivro(usuario2, l1);
} catch (e) {
  erroEmprestado = true;
  assert.strictEqual(e.message, "Livro já emprestado!");
}
assert.strictEqual(erroEmprestado, true, "Deve lançar erro ao tentar pegar livro já emprestado");

console.log("✅ Testes de Erros passaram!");
