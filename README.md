# 📝 Lista de Tudo

Um projeto simples de **Lista de Tarefas (To-Do List)**, onde o usuário pode adicionar, marcar como concluído e remover tarefas.

---

## 🚀 Funcionalidades

* ➕ Adicionar novas tarefas
* ✅ Marcar tarefas como concluídas
* ❌ Remover tarefas
* ⌨️ Adicionar tarefas pressionando **Enter**
* 🔄 Atualização dinâmica da lista

---

## 🛠️ Tecnologias Utilizadas

* HTML5
* CSS3
* JavaScript (Vanilla JS)

---

## 📂 Estrutura do Projeto

```id="b1k9pz"
📁 lista-de-tarefas
 ├── index.html
 ├── styles.css
 └── script.js
```

---

## 💻 Como Funciona

* O usuário digita uma tarefa no campo de texto
* Ao clicar em **Adicionar** ou pressionar **Enter**, a tarefa é inserida na lista
* É possível marcar a tarefa como concluída clicando nela
* Também é possível remover a tarefa com o botão **Remover**

---

## ▶️ Como Executar

1. Baixe ou clone o projeto
2. Abra o arquivo `index.html` no navegador

---

## 📄 Código Principal (Resumo)

### 📝 Adicionar tarefa

```javascript id="x7d2la"
function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  const taskItem = document.createElement("li");
  taskItem.className = "task-item";
  taskItem.innerHTML = `
    <div class="checkbox"></div>
    <span class="task-text">${escapeHTML(taskText)}</span>
    <button class="delete-btn">Remover</button>
  `;

  taskList.appendChild(taskItem);
  taskInput.value = "";
}
```

---

### ✅ Marcar como concluída e remover

```javascript id="p8z4vm"
taskItem.querySelector(".checkbox").addEventListener("click", () => {
  taskItem.classList.toggle("complete");
});

taskItem.querySelector(".delete-btn").addEventListener("click", () => {
  taskItem.remove();
});
```

---

## 👨‍💻 Autor

Desenvolvido por mim 🚀
Projeto simples para praticar manipulação de DOM, eventos e lógica em JavaScript.
