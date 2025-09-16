import assert from "assert";
import { Biblioteca } from "../src/biblioteca.js";

const biblioteca = new Biblioteca();

const livro = biblioteca.cadastrarLivro("Dom Casmurro");
assert.strictEqual(biblioteca.livros.length, 1, "Deve ter 1 livro cadastrado");

const usuario = biblioteca.cadastrarUsuario("João");
assert.strictEqual(biblioteca.usuarios.length, 1, "Deve ter 1 usuário cadastrado");

biblioteca.emprestarLivro(usuario, livro);
assert.strictEqual(livro.disponivel, false, "Livro deve ficar indisponível após empréstimo");
assert.strictEqual(usuario.livrosEmprestados.includes(livro), true, "Usuário deve ter o livro emprestado");

biblioteca.devolverLivro(usuario, livro);
assert.strictEqual(livro.disponivel, true, "Livro deve voltar a ficar disponível após devolução");
assert.strictEqual(usuario.livrosEmprestados.includes(livro), false, "Usuário não deve mais ter o livro");

console.log("✅ Testes de Biblioteca passaram!");
