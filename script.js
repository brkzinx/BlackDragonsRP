function entrar() {
  alert("🔥 Você escolheu o caminho dos Black Dragons!");
}

function mostrarSecao(id) {
  const secoes = document.querySelectorAll(".secao");
  secoes.forEach(secao => secao.style.display = "none");
  document.getElementById(id).style.display = "block";
}

function enviar() {

  const nome = document.getElementById("nome").value.trim();
  const discord = document.getElementById("discord").value.trim();
  const idade = document.getElementById("idade").value.trim();
  const idrp = document.getElementById("idrp").value.trim();
  const motivo = document.getElementById("motivo").value.trim();

  if (!nome || !discord || !idade || !idrp || !motivo) {
    alert("⚠️ Preencha todos os campos!");
    return;
  }

  const webhookURL = "https://discord.com/api/webhooks/1476661080678727893/2pdCx0QNG_-rIR2HjY4GxrxWuudT3B6g9rCbLEzF-bB95QswGJhJHxi0ZjWcfhdy8Ahf"; // coloque seu webhook novo aqui

  fetch(webhookURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: "Black Dragons Bot",
      embeds: [{
        title: "🐉 Nova Inscrição - Black Dragons",
        color: 8388736,
        fields: [
          { name: "Nome no RP", value: nome, inline: false },
          { name: "Discord", value: discord, inline: false },
          { name: "Idade", value: idade, inline: true },
          { name: "ID", value: idrp, inline: true },
          { name: "Motivo", value: motivo, inline: false }
        ],
        footer: {
          text: "Sistema Oficial Black Dragons"
        }
      }]
    })
  })
  .then(() => {
    alert("🔥 Inscrição enviada com sucesso!");
    document.getElementById("nome").value = "";
    document.getElementById("discord").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("idrp").value = "";
    document.getElementById("motivo").value = "";
  })
  .catch(() => {
    alert("❌ Erro ao enviar. Se estiver no JSFiddle pode ser bloqueio.");
  });
}