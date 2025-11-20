function trekLootjes() {
  let names = document.getElementById('names').value.trim().split(/\n+/);
  if (names.length !== 7) { alert("Voer precies 7 namen in."); return; }

  function poging() {
    let pool = [...names, ...names, ...names];
    let result = {};
    for (let p of names) {
      let opties = pool.filter(n => n !== p);
      let unieke = [...new Set(opties)];
      if (unieke.length < 3) return null;

      let getrokken = [];
      for (let i = 0; i < 3; i++) {
        let keuze = opties[Math.floor(Math.random() * opties.length)];
        while (getrokken.includes(keuze) || keuze === p) {
          keuze = opties[Math.floor(Math.random() * opties.length)];
        }
        getrokken.push(keuze);
        pool.splice(pool.indexOf(keuze), 1);
        opties = pool.filter(n => n !== p);
      }
      result[p] = getrokken;
    }
    return result;
  }

  let res = poging();
  while (!res) res = poging();

  document.getElementById('output').textContent =
    Object.entries(res).map(([p, v]) => `${p} → ${v.join(', ')}`).join("\n");
}
