const form = document.getElementById("item-form");
const nomeInput = document.getElementById("nome");
const valorInput = document.getElementById("valor");
const itemsList = document.getElementById("items");
const totalEl = document.getElementById("total");
const cancelBtn = document.getElementById("cancel-btn");
const submitBtn = document.getElementById("submit-btn");

let editingId = null;

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

async function fetchItems() {
  const response = await fetch("/api/shopping");
  const data = await response.json();
  renderItems(data);
}

function renderItems(items) {
  itemsList.innerHTML = "";
  totalEl.textContent = `${items.length} item(ns)`;

  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "item";

    const info = document.createElement("div");
    info.className = "item-info";

    const title = document.createElement("span");
    title.className = "item-title";
    title.textContent = item.nome;

    const meta = document.createElement("span");
    meta.className = "item-meta";
    meta.textContent = formatCurrency(item.valor);

    info.appendChild(title);
    info.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "item-actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Editar";
    editBtn.addEventListener("click", () => startEdit(item));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "danger";
    deleteBtn.textContent = "Excluir";
    deleteBtn.addEventListener("click", () => removeItem(item._id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(info);
    li.appendChild(actions);
    itemsList.appendChild(li);
  });
}

function startEdit(item) {
  editingId = item._id;
  nomeInput.value = item.nome;
  valorInput.value = item.valor;
  submitBtn.textContent = "Salvar";
  cancelBtn.hidden = false;
}

function resetForm() {
  editingId = null;
  form.reset();
  submitBtn.textContent = "Adicionar";
  cancelBtn.hidden = true;
}

async function createItem(payload) {
  await fetch("/api/shopping", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

async function updateItem(id, payload) {
  await fetch(`/api/shopping/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

async function removeItem(id) {
  await fetch(`/api/shopping/${id}`, { method: "DELETE" });
  await fetchItems();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const nome = nomeInput.value.trim();
  const valor = Number(valorInput.value);

  if (!nome || Number.isNaN(valor)) return;

  if (editingId) {
    await updateItem(editingId, { nome, valor });
  } else {
    await createItem({ nome, valor });
  }

  resetForm();
  await fetchItems();
});

cancelBtn.addEventListener("click", () => {
  resetForm();
});

fetchItems();
