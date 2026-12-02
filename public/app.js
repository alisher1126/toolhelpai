const grid = document.getElementById("toolGrid");
const cards = [...document.querySelectorAll(".tool-card")];
const search = document.getElementById("toolSearch");
const filters = [...document.querySelectorAll(".filter")];
const empty = document.getElementById("emptyState");
let activeFilter = "All";
function filterTools() {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = activeFilter === "All" || card.dataset.category === activeFilter;
    const matchesText = (card.dataset.name + " " + card.textContent).toLowerCase().includes(query);
    const show = matchesCategory && matchesText;
    card.hidden = !show;
    if (show) visible++;
  });
  empty.hidden = visible !== 0;
}
search.addEventListener("input", filterTools);
filters.forEach(button => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  filters.forEach(item => item.classList.toggle("active", item === button));
  filterTools();
}));

const backdrop = document.getElementById("modalBackdrop");
const title = document.getElementById("modalTitle");
const description = document.getElementById("modalDescription");
const prompt = document.getElementById("promptInput");
const result = document.getElementById("modalResult");
function openModal(tool = "ToolHelp") {
  title.textContent = tool === "ToolHelp" ? "Welcome to ToolHelp" : tool;
  description.textContent = `You're viewing the ${tool} interface preview. Live AI processing and secure account features are not connected yet.`;
  prompt.value = "";
  result.textContent = "";
  result.className = "modal-result";
  backdrop.hidden = false;
  prompt.focus();
}
function closeModal() { backdrop.hidden = true; }
document.getElementById("loginBtn").addEventListener("click", () => openModal("Log in"));
document.getElementById("signupBtn").addEventListener("click", () => openModal("Create your account"));
document.getElementById("planSignup").addEventListener("click", () => openModal("Create your free account"));
document.querySelectorAll(".launch-tool").forEach(button => button.addEventListener("click", () => openModal(button.dataset.tool)));
document.getElementById("modalClose").addEventListener("click", closeModal);
backdrop.addEventListener("click", event => { if (event.target === backdrop) closeModal(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault(); search.focus();
  }
});
document.getElementById("previewSubmit").addEventListener("click", () => {
  const value = prompt.value.trim();
  result.textContent = value
    ? "Preview received. Live AI generation will be enabled after the secure AI service is connected."
    : "Please enter a short description first.";
  result.className = "modal-result" + (value ? " success" : "");
});
document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector(".main-nav").classList.toggle("open");
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
}));
document.getElementById("year").textContent = new Date().getFullYear();
