const TRABALHOS = [
    //fotos
    { titulo: "Painel de TV", foto: "painel-tv.jpeg", cor: "#b8895a" },
    { titulo: "Guarda-roupa planejado", foto: "guarda-roupa-1.jpeg", cor: "#cdbfae" },
    { titulo: "Armário de cozinha", foto: "armario-1.jpeg", cor: "#d8d4cc" },
    { titulo: "Cozinha planejada", foto: "cozinha-planejada-1.jpeg", cor: "#b8895a" },
    { titulo: "Rack planejado", foto: "rack.jpg", cor: "#2F5D78" },
    { titulo: "Quarto planejado", foto: "quarto-planejado-1.jpeg", cor: "#cfc9c0" },
    // vídeo:
    { titulo: "Armário de banheiro", video: "armario-banheiro.mp4", cor: "#cfc9c0" },

];

const IMG = "src/img/";
const VID = "src/video/";

const galeria = document.getElementById("galeria");
const caixa = document.getElementById("caixa");
const conteudo = document.getElementById("caixa-conteudo");

TRABALHOS.forEach(t => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "foto";
    b.setAttribute("aria-label", "Abrir: " + t.titulo);
    if (t.cor) b.style.setProperty("--c", t.cor);

    const img = new Image();
    img.src = IMG + t.foto;
    img.alt = t.titulo;
    img.loading = "lazy";
    img.onerror = () => img.remove();
    b.append(img);

    if (t.video) b.insertAdjacentHTML("beforeend", '<span class="play" aria-hidden="true">▶</span>');
    const legenda = document.createElement("span");
    legenda.className = "legenda";
    legenda.textContent = t.titulo;
    b.append(legenda);

    b.addEventListener("click", () => abrir(t));
    galeria.append(b);
});

function abrir(t) {
    conteudo.innerHTML = "";
    let midia;
    if (t.video) {
        midia = document.createElement("video");
        midia.src = VID + t.video;
        midia.controls = true;
        midia.autoplay = true;
        midia.playsInline = true;
        midia.muted = true;
        midia.loop = true;
    } else {
        midia = new Image();
        midia.src = IMG + t.foto;
        midia.alt = t.titulo;
    }
    conteudo.append(midia);
    caixa.showModal();
}

caixa.addEventListener("click", e => { if (e.target === caixa) caixa.close(); });
caixa.addEventListener("close", () => { conteudo.innerHTML = ""; });