document.addEventListener("DOMContentLoaded", loadProfile);

async function loadProfile() {
  try {
    const response = await fetch("data/profile.json");

    if (!response.ok) {
      throw new Error(`Не удалось загрузить данные: ${response.status}`);
    }

    const data = await response.json();

    if (!data.program || !data.student || !Array.isArray(data.staff)) {
      throw new Error("В profile.json отсутствуют обязательные данные");
    }

    renderProfile(data);
  } catch (error) {
    console.error(error);
    showProfileError();
  }
}

function renderProfile(data) {

  document.querySelector("#program-title").textContent = data.program.title;
  document.querySelector("#program-description").textContent = data.program.description;

  const programLink = document.querySelector("#program-link");
  programLink.href = data.program.url;

  const details = document.querySelector("#program-details");
  data.program.details.forEach((detail) => {
    const item = document.createElement("span");
    item.textContent = detail;
    details.append(item);
  });

  document.querySelector("#student-card").append(createPersonCard(data.student, true));
  data.staff.forEach((person) => {
    document.querySelector("#staff-cards").append(createPersonCard(person, false));
  });
}

function showProfileError() {
  document.querySelector("#program-title").textContent = "Данные не загрузились";
  document.querySelector("#program-description").textContent = "Открой сайт через локальный или удалённый сервер.";
  document.querySelector("#program-link").hidden = true;
}

function createPersonCard(person, isStudent) {
  const card = document.createElement("article");
  card.className = "person-card";

  const image = document.createElement("img");
  image.src = person.photo;
  image.alt = person.name;
  image.loading = "lazy";
  image.addEventListener("error", () => {
    image.src = "assets/person.svg";
  }, { once: true });

  const content = document.createElement("div");
  const role = document.createElement("span");
  role.className = "person-role";
  role.textContent = person.role;

  const title = document.createElement("h3");
  title.textContent = person.name;

  const email = document.createElement("a");
  email.className = "person-email";
  email.href = `mailto:${person.email}`;
  email.textContent = person.email;

  const links = document.createElement("div");
  links.className = "person-links";

  if (isStudent) {
    person.links.forEach((linkData) => {
      const link = document.createElement("a");
      link.href = linkData.url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = linkData.label;
      links.append(link);
    });
  } else {
    const link = document.createElement("a");
    link.href = person.page;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Страница на сайте НИУ ВШЭ";
    links.append(link);
  }

  content.append(role, title, email, links);
  card.append(image, content);
  return card;
}
