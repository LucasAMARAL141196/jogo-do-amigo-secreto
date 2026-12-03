<h1 align="center">🎁 Amigo Secreto</h1>

<p align="center">
  Aplicação web para organizar o sorteio de amigo secreto, feita com HTML5, CSS3 e JavaScript puro.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Projeto-Acad%C3%AAmico-blue?style=for-the-badge" alt="Projeto acadêmico">
</p>
---

<p align="center">
  <a href="https://lucasamaral141196.github.io/jogo-do-amigo-secreto/">🔗 <b>Acesse o projeto online</b></a>
</p>

---

## 📌 Sobre o projeto

O **Amigo Secreto** é um jogo interativo em que o usuário cadastra os nomes dos participantes e o sistema realiza o sorteio automaticamente, mostrando quem presenteia quem.

Foi um dos meus primeiros projetos no curso de **Análise e Desenvolvimento de Sistemas (ADS)**. Com ele, apliquei na prática os fundamentos de **front-end** e de **lógica de programação** em JavaScript, sem usar frameworks ou bibliotecas.

## ✨ Funcionalidades

- ➕ **Adicionar amigos** pelo campo de texto
- ✅ **Validação de entradas**: não aceita campo vazio nem nomes repetidos
- 🔤 **Formatação automática** dos nomes (primeira letra maiúscula)
- 🎲 **Sorteio aleatório** com no mínimo 4 participantes
- 🔁 **Sorteio em cadeia**: cada pessoa presenteia a próxima da lista embaralhada, e a última presenteia a primeira. Assim, **ninguém tira a si mesmo**
- 🔄 **Reiniciar** a lista e o sorteio para começar de novo

## 🧠 Como o sorteio funciona

1. A lista de amigos é **embaralhada** com o algoritmo **Fisher-Yates**, que garante uma distribuição aleatória uniforme.
2. Cada amigo é ligado ao seguinte, e o último é ligado ao primeiro, formando um ciclo fechado.

```
Ana --> Carlos --> Bia --> Diego --> (volta para) Ana
```

Esse formato resolve de forma simples o problema de alguém sortear a si próprio.

## 🛠️ Tecnologias

- **HTML5**: estrutura semântica da página (`main`, `section`, `article`, `form`)
- **CSS3**: layout com Flexbox, `clip-path`, `drop-shadow` e nomenclatura de classes no padrão **BEM**
- **JavaScript (ES6)**: manipulação do DOM, arrays, eventos e funções
- **Google Fonts**: tipografia (Chakra Petch e Inter)

## 📂 Estrutura do projeto

```
jogo-do-amigo-secreto/
├── assets/
│   └── imagem-presente.png
├── index.html
├── style.css
└── app.js
```

## 🚀 Como executar

Não é necessário instalar nada.

```bash
# 1. Clone o repositório
git clone https://github.com/LucasAMARAL141196/jogo-do-amigo-secreto.git

# 2. Entre na pasta do projeto
cd jogo-do-amigo-secreto
```

Depois, abra o arquivo `index.html` no navegador (clique duas vezes nele ou use a extensão *Live Server* do VS Code).

## 📚 Conceitos praticados

- Manipulação do DOM (`getElementById`, `textContent`, `innerHTML`)
- Eventos com `onclick`
- Arrays (`push`, `includes`) e laços `for`
- Funções reutilizáveis e comentadas
- Tratamento de strings (`trim`, `toUpperCase`, `toLowerCase`, `slice`)
- Validação de dados do usuário
- Algoritmo de embaralhamento (Fisher-Yates)
- Estilização com Flexbox e metodologia BEM

## 🔮 Próximos passos

- [x] Corrigir o botão **Sortear** para não duplicar o resultado quando clicado mais de uma vez
- [ ] Tornar o layout **responsivo** (celulares e tablets) com media queries
- [ ] Trocar `onclick` no HTML por `addEventListener` no JavaScript
- [ ] Permitir **remover** um amigo da lista individualmente
- [ ] Permitir adicionar o nome com a tecla **Enter**
- [ ] Salvar a lista no `localStorage`
- [ ] Melhorar acessibilidade (associar `label` ao `input`, usar `button` no lugar do link "Reiniciar")
- [ ] Publicar a versão online com GitHub Pages

## 👨‍💻 Autor

**Lucas Gilson Amaral Santos**
Estudante de Análise e Desenvolvimento de Sistemas (Cursando)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/lucas-amaral-08112b35a)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/LucasAMARAL141196)

---

<p align="center">Feito com 💙 e muito aprendizado durante a graduação.</p>
