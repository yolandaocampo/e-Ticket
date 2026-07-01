# 🎟️ Ticket Track - Sistema de Compra de Ingressos

Este é um projeto de um sistema dinâmico de compra de ingressos que valida estoques, aplica regras de negócio em tempo real e previne brechas de segurança no lado do cliente.

---

## 🇧🇷 Português

### 📋 Sobre o Projeto
O projeto consiste em um simulador de bilheteria para eventos. Ele permite selecionar o setor desejado (Pista, Cadeira Superior ou Cadeira Inferior), definir a quantidade e realizar a compra, atualizando os estoques imediatamente na tela. 

Focando em **regras de negócio estritas** e **experiência do usuário (UX)**, o sistema foi blindado contra inserções inválidas e limita o teto de compras por sessão.

### 🚀 Funcionalidades Implementadas
* **Validação em Tempo Real:** O campo de quantidade monitora a digitação (`input`) e desabilita o botão "Comprar" se o valor for menor que 1, maior que 10 ou se o campo estiver vazio.
* **Memória de Sessão (Objeto JS):** O JavaScript mantém um registro interno (`comprasRealizadas`) acumulando os ingressos comprados.
* **Trava de Segurança Global:** Assim que o usuário atinge o limite máximo de **10 ingressos por pessoa**, o formulário inteiro é congelado (o select, o input e o botão de compra ficam desabilitados e com estilo visual de bloqueio).
* **Reset Inteligente (Botão Limpar):** Um botão que limpa o carrinho da sessão, reativa todos os campos bloqueados e restaura o estoque original na tela para novos testes sem necessidade de atualizar a página (`refresh`).

### 🛠️ Tecnologias Utilizadas
* **HTML5** (Estrutura semântica)
* **CSS3** (Estilização e posicionamento absoluto para prevenir bugs visuais)
* **JavaScript (ES6+)** (Manipulação do DOM, escutadores de eventos e lógica de negócios)

### 💳 Créditos e Origem
* **HTML & CSS:** Desenvolvidos e fornecidos pela **Alura** como parte de sua trilha de lógica de programação e front-end.
* **Lógica JavaScript e Funcionalidades Avançadas:** Implementadas por mim, adicionando as travas de segurança de 10 ingressos, validação de inputs e o botão de reset total.

---

## 🇺🇸 English

### 📋 About the Project
This project is an event ticket box office simulator. It allows users to select a specific section (Pista, Cadeira Superior, or Cadeira Inferior), set the desired quantity, and checkout, instantly updating the available stock on the screen.

With a strong focus on **strict business rules** and **User Experience (UX)**, the system is fully protected against invalid inputs and enforces a maximum purchase ceiling per session.

### 🚀 Features Implemented
* **Real-Time Input Validation:** The quantity field listens to live input events and instantly disables the "Comprar" button if the value is less than 1, greater than 10, or empty.
* **Session Memory (JS Object):** JavaScript maintains an internal ledger (`comprasRealizadas`) to accumulate purchased tickets across multiple clicks.
* **Global Security Lock:** As soon as the user hits the maximum cap of **10 tickets per person**, the entire form freezes (the dropdown, the input field, and the checkout button become fully disabled with an explicit "not-allowed" visual state).
* **Smart Reset (Clear Button):** A custom button that wipes the session's cart, re-enables all locked elements, and restores the initial stock layout on the screen for easy end-to-end testing without reloading the page.

### 🛠️ Technologies Used
* **HTML5** (Semantic structure)
* **CSS3** (Styling and absolute positioning layout fixes)
* **JavaScript (ES6+)** (DOM manipulation, event listeners, and business logic)

### 💳 Credits
* **HTML & CSS:** Created and provided by **Alura** as part of their programming logic and front-end learning paths.
* **JavaScript Logic & Advanced Features:** Implemented by me, including the 10-ticket security locks, real-time input validations, and the total reset routine.
