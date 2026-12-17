const whatsapp = ""; // Código de país y número, solo dígitos
const dialog = document.querySelector("dialog");
const form = dialog.querySelector("form");
const output = form.querySelector("output");
const menu = document.querySelector("#menu");
const nav = document.querySelector("nav");

function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
function highlight() {
  for (const a of nav.children) a.classList.toggle("active", a.hash === (location.hash || "#inicio"));
}
highlight();
window.addEventListener("hashchange", highlight);
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.querySelector("#cerrar").onclick = () => dialog.close();
document.querySelectorAll("[data-order]").forEach(button => {
  button.onclick = () => {
    if (button.dataset.order) form.elements.producto.value = button.dataset.order;
    const now = new Date();
    form.elements.fecha.min = new Date(now - now.getTimezoneOffset()*60000).toISOString().slice(0,10);
    output.textContent = "";
    dialog.showModal();
  };
});
if (whatsapp) document.querySelector("#enviar").textContent = "Continuar en WhatsApp";
form.oninput = () => output.textContent = "";
form.onsubmit = async event => {
  event.preventDefault();
  const {producto, cantidad, fecha, idea} = Object.fromEntries(new FormData(form));
  const message = `¡Hola! Quiero cotizar mi pedido de ${producto.toLowerCase()} para el ${fecha.split("-").reverse().join("/")}. Piezas o porciones: ${cantidad}. ${idea.trim()}`;
  if (whatsapp) {
    window.open("https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message), "_blank", "noopener");
    return;
  }
  output.textContent = "Copia este mensaje para solicitar tu cotización.\n" + message;
  try {
    await navigator.clipboard.writeText(message);
    output.textContent = "Mensaje copiado. Aún no se ha enviado.\n" + message;
  } catch {}
};
