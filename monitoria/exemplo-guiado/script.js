// ETAPA 3: Validacao com JavaScript
const form = document.getElementById("service-form");
const message = document.getElementById("form-message");

// ETAPA 7: Seguranca com textContent
function showMessage(text, type) {
  message.textContent = text;
  message.classList.remove("is-success", "is-error");
  message.classList.add(type === "success" ? "is-success" : "is-error");
}

function validateFormData(data) {
  if (!data.nome.trim()) {
    return "Informe seu nome.";
  }

  if (!data.email.trim()) {
    return "Informe seu e-mail.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return "Digite um e-mail valido.";
  }

  if (!data.tipoServico) {
    return "Selecione um tipo de servico.";
  }

  if (!data.origem.trim() || !data.destino.trim()) {
    return "Preencha origem e destino.";
  }

  return "";
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const data = {
    nome: String(formData.get("nome") || ""),
    email: String(formData.get("email") || ""),
    tipoServico: String(formData.get("tipo-servico") || ""),
    origem: String(formData.get("origem") || ""),
    destino: String(formData.get("destino") || "")
  };

  const validationError = validateFormData(data);

  if (validationError) {
    showMessage(validationError, "error");
    return;
  }

  showMessage("Solicitacao enviada com sucesso. Em breve voce recebera retorno.", "success");
  form.reset();
});

// ETAPA 4: Mapa com Leaflet
// ETAPA 5: Rota com Leaflet Routing Machine
function initMap() {
  if (!window.L) {
    return;
  }

  const origem = [-23.55052, -46.633308];
  const destino = [-23.563099, -46.654419];

  const map = L.map("map", {
    zoomControl: true
  }).setView(origem, 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  L.marker(origem).addTo(map).bindPopup("Origem");
  L.marker(destino).addTo(map).bindPopup("Destino");

  if (L.Routing && L.Routing.control) {
    L.Routing.control({
      waypoints: [L.latLng(origem[0], origem[1]), L.latLng(destino[0], destino[1])],
      routeWhileDragging: false,
      addWaypoints: false,
      showAlternatives: false,
      fitSelectedRoutes: true,
      lineOptions: {
        styles: [{ color: "#2563eb", opacity: 0.85, weight: 6 }]
      }
    }).addTo(map);
  } else {
    const fallbackLine = L.polyline([origem, destino], {
      color: "#2563eb",
      weight: 6,
      opacity: 0.7
    });
    fallbackLine.addTo(map);
    map.fitBounds(fallbackLine.getBounds(), { padding: [24, 24] });
  }
}

initMap();

