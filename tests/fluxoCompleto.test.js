import assert from "assert";
import { Biblioteca } from "../src/biblioteca.js";

const biblioteca = new Biblioteca();

const livro1 = biblioteca.cadastrarLivro("1984");
const livro2 = biblioteca.cadastrarLivro("A Revolução dos Bichos");
const usuario1 = biblioteca.cadastrarUsuario("Maria");
biblioteca.emprestarLivro(usuario1, livro1);
biblioteca.emprestarLivro(usuario1, livro2);

assert.strictEqual(usuario1.livrosEmprestados.length, 2, "Usuário deve ter 2 livros emprestados");

biblioteca.devolverLivro(usuario1, livro1);
biblioteca.devolverLivro(usuario1, livro2);

assert.strictEqual(usuario1.livrosEmprestados.length, 0, "Usuário deve devolver todos os livros");

console.log("✅ Teste de Fluxo Completo passou!");
