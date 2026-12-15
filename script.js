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
  const generic = whatsapp("Hello Sarah, I would like to enquire about Red Rock Estate."); ["#whatsapp-direct","#whatsapp-float"].forEach(selector => $(selector).href = generic);
  const direct = $("#whatsapp-direct"); if (direct) { const social = document.createElement("div"); social.className = "contact-socials"; social.innerHTML = `<a class="contact-social whatsapp-action" href="${generic}" aria-label="WhatsApp contact" title="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.8L.2 24l6.6-1.7a11.8 11.8 0 0 0 5.3 1.3h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6-3.5-8.3Zm-8.4 18.1h-.1c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.9 1 1-3.8-.2-.4a9.8 9.8 0 0 1-1.5-5.1c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.9-9.8 9.9Zm5.4-7.4c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-.9 1.1-.3.2-.6.1c-1.8-.9-2.9-1.6-4-3.6-.1-.3 0-.4.1-.6l.5-.5c.2-.2.2-.3.3-.5s0-.4 0-.5c-.1-.1-.7-1.6-.9-2.2-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.4s-1 1-1 2.4 1 2.8 1.1 3 .2.3.4.5c2.4 3.6 4.7 4.7 6.5 5.3.5.2.9.2 1.2.1.4-.1 1.8-.7 2.1-1.4s.3-1.3.2-1.4c-.1-.2-.3-.2-.6-.4Z"/></svg></a>`; direct.replaceWith(social); }
  $("#form").addEventListener("submit", event => { event.preventDefault(); const form = event.currentTarget; if (!form.checkValidity()) return form.reportValidity(); const data = new FormData(form); const text = `Hello Sarah, I would like to enquire about Red Rock Estate. Name: ${data.get("name")}; Phone: ${data.get("phone")}; Block: ${data.get("block") || "Not sure yet"}; Message: ${data.get("message") || "Please contact me."}`; open(whatsapp(text), "_blank", "noopener"); $("#message").textContent = "WhatsApp has opened with your enquiry. A visit is by confirmation."; });
  $("#year").textContent = new Date().getFullYear();
})();
