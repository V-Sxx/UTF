
const btApDetSan = document.getElementById("btApSandevistan");
const apDetSan = document.getElementById("apDetSandevistan")
const btApDetKiro = document.getElementById("btApDetKiroshiOp");
const apDetKiro = document.getElementById("apDetKiroshiOp");
const btApDetHand = document.getElementById("btApDetHand");
const apDetHand = document.getElementById("apDetHand");
const btApDetFio = document.getElementById("btApDetArasakaFio");
const apDetFio = document.getElementById("apDetArasakaFio")
const btModEsc = document.getElementById("modEscuro");
const mdClaro = document.getElementById("solModoClaro");
const mdEscuro = document.getElementById("luaModoEscuro");
const form = document.getElementById("formLogin");
const btEnviar = document.getElementById("btEnviar");

btModEsc.addEventListener("click", () => {

    document.body.classList.toggle("modEscAtivado");
    mdClaro.hidden = !mdClaro.hidden;
    mdEscuro.hidden = !mdEscuro.hidden;
    document.querySelectorAll(".tituloProd").forEach((card) => {
        card.classList.toggle("modEscAtivado");
    });
    document.querySelectorAll(".prodVitrine").forEach((card) => {
        card.classList.toggle("modEscAtivado");
    });
    document.querySelectorAll(".prodDesc").forEach((card) => {
        card.classList.toggle("modEscAtivado");
    });
    document.querySelectorAll(".topicoProd").forEach((card) => {
        card.classList.toggle("modEscAtivado");
    });
    document.querySelectorAll(".topico").forEach((card) => {
        card.classList.toggle("modEscAtivado");
    });
    document.querySelectorAll(".tituloTop").forEach((card) => {
        card.classList.toggle("modEscAtivado");
    });
    document.querySelectorAll(".rodape").forEach((card) => {
        card.classList.toggle("modEscAtivado");
    });
    document.querySelectorAll(".rodapeInf").forEach((card) => {
        card.classList.toggle("modEscAtivado");
    });
    document.querySelectorAll(".rodapeTit").forEach((card) => {
        card.classList.toggle("modEscAtivado");
    });
    document.querySelectorAll(".topicoLogin").forEach((card) => {
        card.classList.toggle("modEscAtivado");
    });
    document.querySelectorAll(".tituloLogin").forEach((card) => {
        card.classList.toggle("modEscAtivado");
    });
});

btApDetSan.addEventListener("click", () => {
    btApDetSan.classList.toggle("ativaBtDet");
    apDetSan.hidden = !apDetSan.hidden;
});
btApDetKiro.addEventListener("click", () => {
    btApDetKiro.classList.toggle("ativaBtDet");
    apDetKiro.hidden = !apDetKiro.hidden;
});
btApDetHand.addEventListener("click", () => {
    btApDetHand.classList.toggle("ativaBtDet");
    apDetHand.hidden = !apDetHand.hidden;
});
btApDetFio.addEventListener("click", () => {
    btApDetFio.classList.toggle("ativaBtDet");
    apDetFio.hidden = !apDetFio.hidden;
});

btEnviar.addEventListener("click", () => {
    form = form.reset();
});