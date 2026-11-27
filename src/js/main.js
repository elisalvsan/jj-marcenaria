const WHATSAPP = "5583999712106";

const MOVEIS = {
    "Quarto": ["Guarda-roupa", "Closet", "Cama", "Cabeceira", "Escrivaninha", "Criado-mudo"],
    "Sala": ["Rack", "Painel de TV", "Estante", "Aparador"],
    "Cozinha": ["Armários", "Bancada", "Balcão", "Despensa"],
    "Escritório": ["Mesa", "Estante", "Armário"],
    "Lavanderia": ["Armários", "Bancada"],
    "Banheiro": ["Gabinete", "Armário"],
    "Comércio": ["Balcão", "Prateleiras", "Expositores"]
};
const GERAL = "Ainda não sei / vários móveis ou ambientes diferentes";

const comodo = document.getElementById("comodo");
const movel = document.getElementById("movel");
const enviar = document.getElementById("enviar");

function montarMoveis() {
    const lista = MOVEIS[comodo.value];
    movel.innerHTML = "";
    if (!lista) { movel.hidden = true; return; }
    [GERAL, ...lista].forEach(nome => movel.add(new Option(nome, nome)));
    movel.hidden = false;
}

function atualizar() {
    let texto = "Olá! Vim pelo site e gostaria de solicitar um orçamento";
    if (comodo.value) {
        texto += " para " + comodo.value;
        if (!movel.hidden && movel.value !== GERAL) texto += " (" + movel.value + ")";
    }
    enviar.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto + ".");
}

comodo.addEventListener("change", () => { montarMoveis(); atualizar(); });
movel.addEventListener("change", atualizar);
atualizar();

document.querySelectorAll("[data-zap]").forEach(a => {
    a.addEventListener("click", () => { comodo.focus({ preventScroll: true }); })
});