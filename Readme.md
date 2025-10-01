# 📌 Projeto de Certificação 2 – Criador de Post 

Este repositório contém o **Projeto de Certificação 2** do curso de Frontend-DEVstart.  
O objetivo é desenvolver uma aplicação simples de postagem de conteúdo, que se comunica com uma **API pública (JSONPlaceholder)** e renderiza o resultado dinamicamente.  

---

## 🚀 Funcionalidades  

- 📥 **Formulário de postagem**:  
  - Campo para **Título**  
  - Campo para **Conteúdo**  
  - Botão para enviar o post  

- 📡 **Integração com API**:  
  - Envia os dados para `https://jsonplaceholder.typicode.com/posts` usando `fetch` com método **POST**  
  - Recebe a resposta da API em JSON  

- 📄 **Renderização dinâmica**:  
  - Mostra o **título** e o **conteúdo** do post enviado  
  - Exibe mensagens de erro em caso de falha na requisição  

- 🎨 **Estilização com CSS**:  
  - Formulário centralizado na tela  
  - Fundo com **gradiente moderno**  
  - Campos de entrada com **borda dourada no foco**  
  - Área do post renderizado destacada  

- 📱 **Responsividade garantida**:  
  - Funciona em **desktop, tablets e celulares**  
  - Layout se adapta ao tamanho da tela sem gerar rolagem horizontal  

---

## 🛠️ Tecnologias Utilizadas  

- ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)  → Estrutura da página  
- ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)  → Estilização e responsividade  
- ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) → Lógica e integração com a API 
- ![JSONPlaceholder](https://img.shields.io/badge/JSONPlaceholder-API-blue?style=for-the-badge) → Mock de servidor para simulação de posts  
- ![Fetch API](https://img.shields.io/badge/Fetch-API-4CAF50?style=for-the-badge&logo=javascript&logoColor=white) → Requisições HTTP  


---

## 📂 Estrutura de Arquivos  

```bash
📦 posting--page
 ┣ 📂 src
 ┃ ┣ 📜 style.css     # Estilos e responsividade
 ┃ ┗ 📜 script.js     # Lógica do formulário e integração com API
 ┣ 📜 index.html      # Estrutura principal da aplicação
 ┗ 📜 README.md       # Documentação do projeto
```
---

📸 Demonstração de Uso
O usuário digita um título e um conteúdo
Clica no botão Postar
O sistema envia os dados para a API e renderiza o post abaixo do formulário:

Título: Meu primeiro post
Conteúdo: Esse é um teste de postagem usando JSONPlaceholder.

Em caso de erro, é exibida a mensagem:

Erro ao postar
Erro na requisição: <código do erro>

---

📱 Responsividade

Desktop → Formulário centralizado (máx. 450px de largura)
Tablet (600px–900px) → Formulário mais largo (até 90% da largura da tela)
Celular (≤ 599px) → Formulário ocupa até 95% da tela com fontes e espaçamentos adaptados

---

📖 Como Executar

 Clone este repositório:
`git clone https://github.com/seu-usuario/posting--page.git`


 Acesse a pasta do projeto:
`cd posting--page`


Abra o arquivo index.html no navegador
💡 Dica: use a extensão Live Server no VSCode para recarregar automaticamente as alterações