let porcentaje = 8;
const relleno = document.getElementById("relleno");
const numero = document.getElementById("porcentaje");

function animarAmor() {
  if (porcentaje < 100) {
    porcentaje++;
    numero.textContent = porcentaje + "%";
    relleno.style.width = porcentaje + "%";
    setTimeout(animarAmor, 50);
  }
}
animarAmor();

// Contador de días juntos 💙
const fechaInicio = new Date("2025-06-08");
const hoy = new Date();
const diff = Math.floor((hoy - fechaInicio) / (1000 * 60 * 60 * 24));
document.getElementById("dias").textContent = diff;

const mensajes = [
  "Te amo más cada día",
  "Eres mi persona favorita ",
  "Mi amor por ti es infinito ",
  "Gracias por existir ",
  "Contigo todo es mejor",
  "Mi felicidad eres tú",
  "Eres mi sueño hecho realidad ",
  "Cada momento contigo es mágico ",
  "Eres mi universo",
  "Eres mi todo ",
  "Eres mi razón de sonreír ",
  "Eres mi inspiración diaria ",
  "Eres mi alegría constante ",
  "Eres mi amor eterno ",
  "Eres mi cómplice de vida ",
  "Eres mi luz en la oscuridad ",
  "Eres mi paz interior ",
  "Te ame ayer, te amo hoy, y te amaré siempre ",
  "El trinomio cuadrado no es tan perfecto como tu", 
  "Eres la melodía que alegra mi vida ",
  "Cada latido de mi corazon te pertenece a ti ",
  "Te amo mil ocho mil",
  "Eres mi paraíso en la tierra ",
  "Casemonos pronto, mi amor ",
  "Formemos una familia llena de amor ",
  "Eres con quien siempre quiero estar ",
  "Quiero envejecer a tu lado ",
  "Quiero construir un futuro contigo ",
  "Envejecer contigo es mi mayor deseo ",
   
];

function mostrarMensaje() {
  const div = document.createElement("div");
  div.className = "mensaje";
  div.textContent = mensajes[Math.floor(Math.random() * mensajes.length)];

  // Posición aleatoria
  const x = Math.random() * (window.innerWidth - 200);
  const y = Math.random() * (window.innerHeight - 150);
  div.style.left = `${x}px`;
  div.style.top = `${y}px`;

  document.getElementById("mensajes").appendChild(div);

  // Eliminar después de 3.5 segundos
  setTimeout(() => div.remove(), 3500);
}
