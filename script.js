/* ==========================================================
   CONFIGURAÇÕES — altere aqui
   ========================================================== */
const CONFIG = {
  // WhatsApp que recebe as mensagens do formulário.
  // Formato: 55 + DDD + número, só dígitos.
  whatsapp: "5511972775432",

  // Frases que aparecem sendo "digitadas" no topo do site.
  frasesDigitando: [
    "Engenheiro de Produção",
    "Lean Six Sigma Black Belt",
    "especialista em IA aplicada à indústria",
    "focado em OEE e EBITDA"
  ]
};

/* ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // MENU MOBILE
  const menu = document.getElementById("nav-menu");
  const overlay = document.getElementById("menu-overlay");

  window.toggleMenu = () => {
    if (!menu || !overlay) return;
    menu.classList.toggle("active");
    overlay.classList.toggle("active");
  };

  // TEXTO DIGITANDO (fica fixo para quem pede menos movimento no sistema)
  const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const alvoTyping = document.getElementById("typing");

  if (alvoTyping) {
    if (window.Typed && !menosMovimento) {
      new Typed("#typing", {
        strings: CONFIG.frasesDigitando,
        typeSpeed: 60,
        backSpeed: 35,
        backDelay: 1600,
        loop: true
      });
    } else {
      alvoTyping.textContent = CONFIG.frasesDigitando[1];
    }
  }

  // FORMULÁRIO → WHATSAPP
  const form = document.getElementById("formContato");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault(); // só roda depois que o navegador validou os campos obrigatórios

      const nome = document.getElementById("nome").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensagem = document.getElementById("mensagem").value.trim();

      const texto = encodeURIComponent(
        `Olá, Guilherme! Meu nome é ${nome}.\nE-mail: ${email}\nMensagem: ${mensagem}`
      );

      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${texto}`, "_blank", "noopener");
    });
  }
});
