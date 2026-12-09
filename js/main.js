document.addEventListener("DOMContentLoaded", () => {
  const currentPage = document.body.dataset.page;
  const currentLink = document.querySelector(`[data-nav="${currentPage}"]`);

  if (currentLink) {
    currentLink.classList.add("active");
    currentLink.setAttribute("aria-current", "page");
  }
});
