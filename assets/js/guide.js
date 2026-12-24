const sectionMenu = document.querySelector(".section-menu");
function syncMenuOffset() {
  document.documentElement.style.setProperty("--section-menu-height", sectionMenu.offsetHeight + "px");
}
syncMenuOffset();
new ResizeObserver(syncMenuOffset).observe(sectionMenu);

const markWidth = document.querySelector("#mark-width");
const markVariant = document.querySelector("#size-variant");
const sizeMark = document.querySelector("#size-mark");
const markSize = document.querySelector("#mark-size");

function updateMarkWidth() {
  sizeMark.width = Number(markWidth.value);
  markSize.value = markWidth.value + " px";
}
markWidth?.addEventListener("input", updateMarkWidth);
markVariant?.addEventListener("change", () => {
  const option = markVariant.selectedOptions[0];
  sizeMark.src = option.value;
  sizeMark.alt = option.textContent + " at the selected width";
  markWidth.value = option.dataset.minimum;
  updateMarkWidth();
});

const previewDialog = document.querySelector(".image-preview");
const enlargedImage = previewDialog?.querySelector("img");

document.querySelectorAll(".preview-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const image = trigger.querySelector("img");
    const art = trigger.closest(".art");
    enlargedImage.src = image.getAttribute("src");
    enlargedImage.alt = image.alt;
    previewDialog.classList.toggle("dark", art?.classList.contains("dark") || art?.classList.contains("on-dark") || false);
    previewDialog.showModal();
  });
});

previewDialog?.addEventListener("close", () => enlargedImage.removeAttribute("src"));

document.querySelectorAll("[data-logo]").forEach((card) => {
  const image = card.querySelector("img");
  const art = card.querySelector(".art");
  const choices = card.querySelectorAll("button[data-format]");
  const download = card.querySelector(".download-trigger");
  const preview = card.querySelector(".preview-trigger");
  choices.forEach((choice) => {
    choice.addEventListener("click", () => {
      const format = choice.dataset.format;
      const label = format.toUpperCase();
      const file = card.dataset.logo + "." + format;
      image.src = file;
      const kind = card.dataset.kind || "logo";
      image.alt = card.dataset.name + " Ivel Truckworks " + kind + ", " + label;
      download.href = file;
      download.setAttribute("aria-label", "Download " + image.alt);
      preview.setAttribute("aria-label", "Enlarge " + image.alt);
      art.classList.toggle("on-dark", format !== "jpg" && card.dataset.dark === "true");
      choices.forEach((button) => button.setAttribute("aria-pressed", String(button === choice)));
    });
  });
});
