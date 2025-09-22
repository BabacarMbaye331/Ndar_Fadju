window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// menu toogle

const open_menu = document.getElementById("open_menu");
const close_menu = document.getElementById("close_menu");
const navbar = document.querySelector(".navbar");

open_menu.addEventListener("click", function () {
    navbar.classList.add("menu_deroullant");
    const expanded = open_menu.getAttribute("aria-expanded") === "true";
    open_menu.setAttribute("aria-expanded", !expanded);
})

close_menu.addEventListener("click", function () {
    navbar.classList.remove("menu_deroullant");

})

// ---------------------fenetre modale

// fenetre chat
const openChat = document.getElementById("messagerie");
const closeChat = document.getElementById("close_chat");
const fenetre_dialogue = document.getElementById("dialogue");
const chat_input = document.querySelector("#chat_input");
const btn_send = document.getElementById("send_message");
const chat_body = document.getElementById("chat-body");
const overlay = document.getElementById("overlay")

// Ouvrir / fermer la fenetre_dialogue
openChat.addEventListener("click", function (e) {
    e.preventDefault();

    fenetre_dialogue.setAttribute("aria-hidden", "true");
    fenetre_dialogue.setAttribute("aria-expended", "true");
    fenetre_dialogue.setAttribute("aria-haspopup", "true");

    fenetre_dialogue.style.right = "5em"
    openChat.style.display = "none"
    overlay.style.display = "block";
});

// fermiture du fenetre modale
closeChat.addEventListener("click", function (e) {
    e.preventDefault();

    fenetre_dialogue.setAttribute("aria-hidden", "false");
    fenetre_dialogue.setAttribute("aria-expended", "false");
    fenetre_dialogue.setAttribute("aria-haspopup", "false");

    fenetre_dialogue.style.right = "-500px"
    openChat.style.display = "block"
    overlay.style.display = "none";
});



  // Fonction d’envoi
  function sendMessage() {
    const message = chat_input.value.trim();
    if (message === "") return;

    // Ajouter le message de l'utilisateur
    chat_body.innerHTML += `<p><strong>Vous:</strong> ${message}</p>`;
    chat_input.value = "";

    // Réponse IA simulée
    let reponse = "Je n'ai pas bien compris. Pouvez-vous préciser ?";
    if (message.toLowerCase().includes("rendez-vous")) {
      reponse = "Vous pouvez réserver un rendez-vous via la page Rendez-vous ✅.";
    } else if (message.toLowerCase().includes("urgence")) {
      reponse = "⚠️ En cas d'urgence, appelez immédiatement le 15 ou utilisez notre page Urgence.";
    } else if (message.toLowerCase().includes("bonjour")) {
      reponse = "Bonjour ! Comment puis-je vous aider aujourd'hui ?";
    } else if (message.toLowerCase().includes("merci")) {
        reponse = "je t'en prie merci d'avoire choisis Ndar Fadju";
    }

    chat_body.innerHTML += `<p><strong>IA:</strong> ${reponse}</p>`;
    chat_body.scrollTop = chat_body.scrollHeight;
  }

  // Envoi au clic ou touche "Enter"
  btn_send.addEventListener("click", sendMessage);
  chat_input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });

