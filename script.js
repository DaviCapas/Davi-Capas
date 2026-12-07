// 1) Troque pelo número do WhatsApp com código do país e DDD.
// Exemplo fictício: 5511999999999 (não use esse número).
const WHATSAPP_NUMBER = "5561995639863";

document.getElementById("year").textContent = new Date().getFullYear();

function whatsappLink(message) {
  if (!/^\d{12,13}$/.test(WHATSAPP_NUMBER)) {
    alert("Antes de usar os pedidos, coloque seu número de WhatsApp no arquivo script.js.");
    return "#contato";
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.getElementById("whatsapp").addEventListener("click", function (event) {
  const url = whatsappLink("Olá! Vim pelo site Davi_.Capas e quero fazer um pedido.");
  if (url === "#contato") event.preventDefault();
  else this.href = url;
});

document.querySelectorAll(".order").forEach((button) => {
  button.addEventListener("click", function (event) {
    const product = this.dataset.product || "Quero saber mais sobre as capas";
    const url = whatsappLink(`Olá! Vim pelo site Davi_.Capas. Tenho interesse em: ${product}.`);
    if (url === "#contato") event.preventDefault();
    else this.href = url;
  });
});
