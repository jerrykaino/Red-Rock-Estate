(() => {
  const $ = (selector) => document.querySelector(selector);
  const whatsapp = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
  const grid = $("#property-grid"), search = $("#search"), status = $("#status-filter"), blockSelect = $("#block-select");
  const safe = (value) => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
  const render = () => {
    const term = search.value.trim().toLowerCase();
    const records = BLOCKS.filter((block) => (!term || block.name.toLowerCase().includes(term)) && (!status.value || block.status === status.value));
    grid.innerHTML = records.length ? records.map(block => `<a class="listing" href="#contact" data-block="${safe(block.name)}"><span>${safe(block.status)}</span><h3>${safe(block.name)}</h3><p>${safe(block.size)}</p><p>${safe(block.price)}</p></a>`).join("") : "<p>No blocks match that search.</p>";
  };
  [search,status].forEach(element => element.addEventListener("input", render)); render();
  BLOCKS.forEach(block => { const option = document.createElement("option"); option.value = block.name; option.textContent = `${block.name} — ${block.status}`; blockSelect.append(option); });
  grid.addEventListener("click", event => { const card = event.target.closest("[data-block]"); if (card) blockSelect.value = card.dataset.block; });
  const menu = $("#menu"), nav = $("#nav"); menu.addEventListener("click", () => { const open = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(open)); }); nav.addEventListener("click", () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); });
  const generic = whatsapp("Hello Sarah, I would like to enquire about Red Rock Estate.");
  $("#whatsapp-float").href = generic;
  $("#form").addEventListener("submit", event => { event.preventDefault(); const form = event.currentTarget; if (!form.checkValidity()) return form.reportValidity(); const data = new FormData(form); const text = `Hello Sarah, I would like to enquire about Red Rock Estate. Name: ${data.get("name")}; Phone: ${data.get("phone")}; Block: ${data.get("block") || "Not sure yet"}; Message: ${data.get("message") || "Please contact me."}`; open(whatsapp(text), "_blank", "noopener"); $("#message").textContent = "WhatsApp has opened with your enquiry. A visit is by confirmation."; });
  $("#year").textContent = new Date().getFullYear();
})();
