// Lomakkeen validointi. Tee tehtävä vaiheittain OHJE.md:n ohjeiden mukaan.

const lomake = document.getElementById("lomake");
const onnistui = document.getElementById("onnistui");

// Näyttää kentän virheilmoituksen sen omassa virhe-elementissä, esimerkiksi #kayttaja-virhe.
// Tyhjä viesti ("") poistaa virheilmoituksen.
function naytaVirhe(kentanId, viesti) {
  document.getElementById(kentanId + "-virhe").textContent = viesti;
}

lomake.addEventListener("submit", function (tapahtuma) {
  // Lomaketta ei lähetetä mihinkään: estetään sivun uudelleenlataus.
  tapahtuma.preventDefault();

  // Vaihe 1: pakolliset kentät. Kun kaikki kentät ovat kunnossa, näytä viesti #onnistui-elementissä.
  let kaikkiKunnossa = true;
  if (lomake.kayttaja.value.trim() === "") {
    naytaVirhe("kayttaja", "Käyttäjätunnus on pakollinen.");
    kaikkiKunnossa = false;
  } else {
    naytaVirhe("kayttaja", "");
  }

  if (lomake.postinumero.value.trim() === "") {
    naytaVirhe("postinumero", "Postinumero on pakollinen.");
    kaikkiKunnossa = false;
  } else {
    naytaVirhe("postinumero", "");
  }

  if (lomake.salasana.value.trim() === "") {
    naytaVirhe("salasana", "Salasana on pakollinen.");
    kaikkiKunnossa = false;
  } else {
    naytaVirhe("salasana", "");
  }

  if (lomake.sahkoposti.value.trim() === "") {
    naytaVirhe("sahkoposti", "Sähköposti on pakollinen.");
    kaikkiKunnossa = false;
  } else {
    naytaVirhe("sahkoposti", "");
  }

  if (kaikkiKunnossa) {
    onnistui.textContent = "Lomake lähetetty onnistuneesti!";
  } else {
    onnistui.textContent = "";
  }

  // Vaihe 2: käyttäjä-ID ja postinumero.

  // Vaihe 3: salasana.

  // Vaihe 4: sähköposti.
});
