const birPage = "https://www.bir.gov.ph/zonal-values";

const normalize = (value) => value.toLowerCase().trim();

function buildSearchUrl(query) {
  const encoded = encodeURIComponent(`site:bir-cdn.bir.gov.ph zonal value ${query}`);
  return `https://www.google.com/search?q=${encoded}`;
}

function renderRegions(filter = "") {
  const grid = document.getElementById("regionGrid");
  const resultCount = document.getElementById("resultCount");
  const q = normalize(filter);

  const items = window.PH_LOCATIONS.filter(({ region, provinces }) => {
    if (!q) return true;
    if (normalize(region).includes(q)) return true;
    return provinces.some((p) => normalize(p).includes(q));
  });

  grid.innerHTML = items
    .map(({ region, provinces }) => {
      const provinceList = provinces.map((province) => `<li>${province}</li>`).join("");
      const googleLink = buildSearchUrl(region);

      return `
        <article class="region-card">
          <h3>${region}</h3>
          <ul>${provinceList}</ul>
          <div class="region-actions">
            <a href="${birPage}" target="_blank" rel="noopener noreferrer">Open BIR Portal</a>
            <a href="${googleLink}" target="_blank" rel="noopener noreferrer">Search BIR Files</a>
          </div>
        </article>
      `;
    })
    .join("");

  resultCount.textContent = `${items.length} region(s) shown`;
}

document.getElementById("search").addEventListener("input", (e) => {
  renderRegions(e.target.value);
});

renderRegions();
