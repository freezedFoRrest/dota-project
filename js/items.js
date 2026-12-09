document.addEventListener("DOMContentLoaded", loadItems);

async function loadItems() {
  const targets = {
    carry: document.querySelector("#items-carry"),
    defense: document.querySelector("#items-defense"),
    utility: document.querySelector("#items-utility")
  };

  try {
    const response = await fetch("data/items.json");

    if (!response.ok) {
      throw new Error(`Не удалось загрузить данные: ${response.status}`);
    }

    const items = await response.json();

    if (!Array.isArray(items)) {
      throw new Error("В items.json должен находиться массив предметов");
    }

    renderItems(items, targets);
  } catch (error) {
    console.error(error);
    showLoadError(targets);
  }
}

function renderItems(items, targets) {
  items.forEach((item) => {
    const target = targets[item.category];
    if (!target) return;

    const card = document.createElement("article");
    card.className = "item-card";

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = `Предмет ${item.name}`;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "item-content";

    const title = document.createElement("h3");
    title.textContent = item.name;

    const summary = document.createElement("p");
    summary.textContent = item.summary;

    const use = document.createElement("span");
    use.textContent = item.use;

    content.append(title, summary, use);
    card.append(image, content);
    target.append(card);
  });
}

function showLoadError(targets) {
  Object.values(targets).forEach((target) => {
    if (!target) return;

    const message = document.createElement("p");
    message.textContent = "Предметы не загрузились. Открой сайт через локальный сервер.";
    target.append(message);
  });
}
