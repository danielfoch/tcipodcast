/* Livestream deck extras, loaded after the shared deck.js:
   speaker notes (N key or the Notes button), scroll reset on slide change, and an image zoom
   so every screenshot can be read at full size on a phone. */
(function(){
  const deck = document.querySelector(".deck");
  if (!deck) return;

  const notesBtn = document.querySelector("[data-notes]");
  function setNotes(on){
    deck.classList.toggle("show-notes", on);
    if (notesBtn) notesBtn.setAttribute("aria-pressed", on ? "true" : "false");
  }
  if (notesBtn) notesBtn.addEventListener("click", () => setNotes(!deck.classList.contains("show-notes")));

  window.addEventListener("deck:change", (e) => {
    if (e.detail && e.detail.slide) e.detail.slide.scrollTop = 0;
  });

  const box = document.createElement("div");
  box.className = "lightbox";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Enlarged image");
  box.innerHTML = '<div class="lb-bar"><p class="lb-credit"></p><button type="button" class="notes-btn lb-close">Close</button></div>' +
    '<div class="lb-scroll" tabindex="0"><img alt=""></div>';
  document.body.appendChild(box);
  const boxImg = box.querySelector("img");
  const boxCredit = box.querySelector(".lb-credit");
  const boxScroll = box.querySelector(".lb-scroll");
  const closeBtn = box.querySelector(".lb-close");
  let opener = null;

  function setFull(on){
    const natural = boxImg.naturalWidth || 1400;
    box.style.setProperty("--full-w", Math.min(natural, Math.max(1100, window.innerWidth * 1.6)) + "px");
    box.classList.toggle("full", on);
  }
  function openBox(link){
    const img = link.querySelector("img");
    const caption = link.parentElement.querySelector("figcaption");
    opener = link;
    boxImg.src = link.getAttribute("href");
    boxImg.alt = img ? img.alt : "";
    boxCredit.innerHTML = caption ? caption.innerHTML : "";
    box.hidden = false;
    // Phones open at a readable size and pan; wide screens open fitted to the window.
    setFull(window.innerWidth < 900);
    boxScroll.scrollTop = 0;
    boxScroll.scrollLeft = 0;
    closeBtn.focus();
  }
  function closeBox(){
    box.hidden = true;
    boxImg.removeAttribute("src");
    if (opener) opener.focus();
    opener = null;
  }
  document.querySelectorAll("a.zoom").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      openBox(link);
    });
  });
  closeBtn.addEventListener("click", closeBox);
  boxImg.addEventListener("load", () => setFull(box.classList.contains("full")));
  boxScroll.addEventListener("click", () => setFull(!box.classList.contains("full")));
  ["touchstart", "touchend"].forEach((type) => box.addEventListener(type, (e) => e.stopPropagation(), { passive: true }));

  // Runs before the deck's own key handler so slides do not change behind an open image.
  window.addEventListener("keydown", (e) => {
    if (!box.hidden) {
      if (e.key === "Escape") { e.preventDefault(); closeBox(); }
      if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); }
      if (!e.metaKey && !e.ctrlKey && !e.altKey) e.stopPropagation();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "n" || e.key === "N") setNotes(!deck.classList.contains("show-notes"));
  }, true);
})();
