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

const downloadLinks = document.querySelectorAll("a[download]");
if (downloadLinks.length) {
  const status = document.createElement("p");
  status.className = "download-status";
  status.setAttribute("role", "status");
  document.body.append(status);

  downloadLinks.forEach((link) => {
    link.addEventListener("click", async (event) => {
      event.preventDefault();
      if (link.getAttribute("aria-busy") === "true") return;
      if (location.protocol === "file:") {
        status.textContent = "Open the local preview through a web server to download files.";
        return;
      }

      link.setAttribute("aria-busy", "true");
      status.textContent = "";
      try {
        const file = new URL(link.href);
        const response = await fetch(file, { mode: "same-origin" });
        if (!response.ok) throw new Error("Download request failed.");

        const contents = await response.blob();
        const objectUrl = URL.createObjectURL(contents.slice(0, contents.size, "application/octet-stream"));
        const save = document.createElement("a");
        save.href = objectUrl;
        save.download = decodeURIComponent(file.pathname.split("/").pop());
        document.body.append(save);
        save.click();
        save.remove();
        setTimeout(() => URL.revokeObjectURL(objectUrl), 30_000);
      } catch {
        status.textContent = "The file could not be downloaded. Please try again.";
      } finally {
        link.removeAttribute("aria-busy");
      }
    });
  });
}
