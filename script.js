const kafshet = {
  reksi: {
    emri: "Reksi",
    meta: "Qen • 2 vjec • Prishtine",
    foto: "qan.png",
    pershkrimi: "Qen i dashur dhe energjik, i vaksinuar dhe gati per shtepi te re."
  },
  rori: {
    emri: "Rori",
    meta: "Lepur • 1 vjec • Gjakove",
    foto: "leper.png",
    pershkrimi: "Lepur i qete dhe i paster, ideal per ambient te brendshem."
  },
  roki: {
    emri: "Roki",
    meta: "Mace • 3 vjec • Peje",
    foto: "mac.png",
    pershkrimi: "Mace lozonjare dhe e shoqerueshme, pelqen vemendjen."
  },
  luna: {
    emri: "Luna",
    meta: "Qen • 2 vjec • Prizren",
    foto: "qenii.png",
    pershkrimi: "Qenush i vogel dhe i embel, shume i pershtatshem per apartament."
  },
  bobi: {
    emri: "Bobi",
    meta: "Qen • 4 vjec • Gjilan",
    foto: "qeniiii.png",
    pershkrimi: "Qen i qete dhe i dashur, i mesuar me ambient shtepie."
  },
  mimi: {
    emri: "Mimi",
    meta: "Mace • 6 muajsh • Ferizaj",
    foto: "macaa.png",
    pershkrimi: "Kotele e vogel dhe plot gjalleri, shume e dashur."
  },
  maxi: {
    emri: "Maxi",
    meta: "Lepur • 1 vjec • Mitrovice",
    foto: "leepuri.png",
    pershkrimi: "Lepur i urte dhe i paster, gati per familje te re."
  },
  ruro: {
    emri: "Ruro",
    meta: "Mace • 3 vjec • Gjakove",
    foto: "kafsha8.png",
    pershkrimi: "Mace e qete dhe e shoqerueshme, e pershtatshme per cdo familje."
  },
  bela: {
    emri: "Bela",
    meta: "Qen • 5 vjec • Prishtine",
    foto: "kafsha9.jpg",
    pershkrimi: "Qen i menqur, besnik dhe shume i sjellshem me njerez."
  }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const k = id ? kafshet[id.toLowerCase()] : null;

if (k) {
  document.getElementById("foto").src = k.foto;
  document.getElementById("foto").alt = k.emri;
  document.getElementById("emri").innerText = k.emri;
  document.getElementById("meta").innerText = k.meta;
  document.getElementById("pershkrimi").innerText = k.pershkrimi;
} else {
  document.getElementById("emri").innerText = "Kafsha nuk u gjet";
  document.getElementById("pershkrimi").innerText = "Kthehu mbrapa te lista e kafsheve.";
}