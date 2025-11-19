# Atividade 1 - Padrão de Projeto - Abstract Factory
Engenharia de Software - UFR
Arquitetura de Software - Professor Maikon

Alunos:
Emanuelly Alves Velasco
Thiago Cavalcante dos Santos

Padrão de Projeto: Abstract Factory

O código desenvolvido cria uma interface genérica que deve ser utilizada como base para as classes que serão criadas. As classes concretas utilizam a interface genérica para criar os objetos de diferentes variantes.
Este padrão de projeto fornece uma interface para criar famílias de objetos relacionados sem especificar suas classes concretas, ele faz com que os objetos que estão sendo criados sejam compatíveis entre si, ou seja, são da mesma família. Por exemplo: O carro e a moto são da marca Honda ou da marca BMW, e eles não se confundem, o cliente que deseja uma moto Honda não irá receber uma moto BMW. Outro benefício deste tipo de projeto é que o código de criação dos objetos ficam em um único lugar (HondaFactory e BMWFactory). Além disso, caso seja necessário adicionar novas variantes, é possível adicionar sem dar problema no código do cliente que já foi implementado.

Passos para instalação:
No terminal, executar os comandos:
-npm init -y
-npm install typescript ts-node --save-dev
-npx tsc -init

Passos para execução:
No terminal, executar os comandos:
-npx tsc main.ts
-node main.js
