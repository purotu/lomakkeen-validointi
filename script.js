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

  if (lomake.nimi.value.trim() === "") {
    naytaVirhe("nimi", "Nimi on pakollinen.");
    kaikkiKunnossa = false;
  } else {
    naytaVirhe("nimi", "");
  }

  if (lomake.osoite.value.trim() === "") {
    naytaVirhe("osoite", "Osoite on pakollinen.");
    kaikkiKunnossa = false;
  } else {
    naytaVirhe("osoite", "");
  }

  if (lomake.postinumero.value.trim() === "") {
    naytaVirhe("postinumero", "Postinumero on pakollinen.");
    kaikkiKunnossa = false;
  } else {
    naytaVirhe("postinumero", "");
  }

  if (lomake.maa.value.trim() === "") {
    naytaVirhe("maa", "Maa on pakollinen.");
    kaikkiKunnossa = false;
  } else {
    naytaVirhe("maa", "");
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

  // Vaihe 2: käyttäjä-ID ja postinumero.
  if (lomake.kayttaja.value.trim() !== "" && lomake.postinumero.value.trim() !== "") {
    const kayttaja = lomake.kayttaja.value.trim();
    const postinumero = lomake.postinumero.value.trim();

    if (kayttaja.length < 6) {
      naytaVirhe("kayttaja", "Käyttäjätunnuksen on oltava vähintään 6 merkkiä pitkä.");
      kaikkiKunnossa = false;
    } else {
      naytaVirhe("kayttaja", "");
    }
    
    if (!/^\d{5}$/.test(postinumero)) {
      naytaVirhe("postinumero", "Postinumero on oltava viisi numeroa.");
      kaikkiKunnossa = false;
    } else {
      naytaVirhe("postinumero", "");
    }
  }
  // Vaihe 3: salasana.
  if (lomake.salasana.value.trim() !== "") {
    const salasana = lomake.salasana.value.trim();
    if (salasana.length < 6) {
      naytaVirhe("salasana", "Salasanan on oltava vähintään 6 merkkiä pitkä.");
      kaikkiKunnossa = false;
    } else if (!/[A-Z]/.test(salasana)) {
      naytaVirhe("salasana", "Salasanassa on oltava vähintään yksi iso kirjain.");
      kaikkiKunnossa = false;
    } else if (!/[0-9]/.test(salasana)) {
      naytaVirhe("salasana", "Salasanassa on oltava vähintään yksi numero.");
      kaikkiKunnossa = false;
    } else if (!/[!@£$€&%#]/.test(salasana)) {
      naytaVirhe("salasana", "Salasanassa on oltava vähintään yksi erikoismerkki.");
      kaikkiKunnossa = false;
    } else {
      naytaVirhe("salasana", "");
    }
  }
  // Vaihe 4: sähköposti.
  if (lomake.sahkoposti.value.trim() !== "") {
    const sahkoposti = lomake.sahkoposti.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sahkoposti)) {
      naytaVirhe("sahkoposti", "Sähköpostiosoite ei ole kelvollinen.");
      kaikkiKunnossa = false;
    } else {
      naytaVirhe("sahkoposti", "");
    }
  }

  if (kaikkiKunnossa) {
    onnistui.textContent = "Lomake lähetetty onnistuneesti!";
  } else {
    onnistui.textContent = "";
  }
});
