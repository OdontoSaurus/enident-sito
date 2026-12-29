// Il finto esempio dell'assistente nella pagina iniziale: niente viene scritto da nessuna parte.
// Con la tastiera: il fuoco passa a «Riprova l'esempio» dopo la scelta, e torna su «Conferma».
(function () {
  var e = function (id) { return document.getElementById("esempio-" + id); };
  var titolo = e("titolo"), scelta = e("scelta"), riprova = e("riprova");
  if (!titolo || !scelta || !riprova) return;
  var iniziale = titolo.textContent;
  var fine = function (testo) {
    titolo.textContent = testo;
    scelta.hidden = true;
    riprova.hidden = false;
    riprova.focus();
  };
  e("conferma").addEventListener("click", function () { fine("Appuntamento creato (nell'esempio)"); });
  e("annulla").addEventListener("click", function () { fine("Annullato: non è stato scritto nulla"); });
  riprova.addEventListener("click", function () {
    titolo.textContent = iniziale;
    scelta.hidden = false;
    riprova.hidden = true;
    e("conferma").focus();
  });
})();
