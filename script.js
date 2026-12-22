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
    "Consultor em Melhoria Contínua",
    "Excelência Operacional",
    "Transformação Digital & IA"
  ],

  // Cor das partículas animadas do fundo do topo.
  corParticulas: "#1e90ff"
};

/* ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // MENU MOBILE
  const menu = document.getElementById("nav-menu");
  const overlay = document.getElementById("menu-overlay");

  window.toggleMenu = () => {
    if (!menu || !overlay) return;
    menu.classList.toggle("active");
    overlay.classList.toggle("active");
  };

  // TEXTO DIGITANDO
  const alvoTyping = document.getElementById("typing");
  if (alvoTyping) {
    if (window.Typed && !menosMovimento) {
      new Typed("#typing", {
        strings: CONFIG.frasesDigitando,
        typeSpeed: 70,
        backSpeed: 40,
        loop: true
      });
    } else {
      alvoTyping.textContent = CONFIG.frasesDigitando[1];
    }
  }

  // PARTÍCULAS DO FUNDO
  if (window.particlesJS && !menosMovimento) {
    particlesJS("particles-js", {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: CONFIG.corParticulas },
        shape: { type: "circle" },
        opacity: { value: 0.55 },
        size: { value: 3, random: true },
        line_linked: { enable: true, distance: 150, color: CONFIG.corParticulas, opacity: 0.35, width: 1 },
        move: { enable: true, speed: 2 }
      },
      interactivity: {
        events: {
          onhover: { enable: true, mode: "repulse" },
          onclick: { enable: true, mode: "push" }
        },
        modes: {
          repulse: { distance: 120 },
          push: { particles_nb: 4 }
        }
      },
      retina_detect: true
    });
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
