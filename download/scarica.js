// Il link diretto all'installer dell'ultima versione, letto dalle release pubbliche su GitHub.
document.getElementById("anno").textContent = new Date().getFullYear();
fetch("https://api.github.com/repos/OdontoSaurus/enident-releases/releases/latest")
  .then(function (r) { return r.ok ? r.json() : null; })
  .then(function (rel) {
    if (!rel || !rel.assets) return;
    // l'installer della release più recente (Enident_<versione>_x64-setup.exe), mai la firma .sig;
    // se non c'è, il link resta la pagina della release
    var exe = rel.assets.find(function (a) { return /-setup\.exe$/i.test(a.name); });
    if (exe) document.getElementById("download").href = exe.browser_download_url;
    if (rel.tag_name) document.getElementById("versione").textContent = "Versione " + rel.tag_name.replace(/^v/, "");
  })
  .catch(function () {});
