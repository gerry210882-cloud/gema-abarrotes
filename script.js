const cartCount = document.querySelector("#cartCount");
const toast = document.querySelector("#toast");
const addButtons = document.querySelectorAll(".add-button");
const clearCart = document.querySelector("#clearCart");
let count = 0;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    cartCount.textContent = count;
    button.textContent = "Agregado";
    button.classList.add("added");
    showToast(`${button.dataset.name} agregado`);
  });
});

clearCart.addEventListener("click", () => {
  count = 0;
  cartCount.textContent = count;
  addButtons.forEach((button) => {
    button.textContent = "Agregar";
    button.classList.remove("added");
  });
  showToast("Selección vaciada");
});

let installPrompt;
const installButton = document.querySelector("#installButton");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
  showToast("Gema instalada");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}
