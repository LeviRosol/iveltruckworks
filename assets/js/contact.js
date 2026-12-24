const inquiry = document.querySelector("#build-inquiry");
const send = inquiry.querySelector('button[type="submit"]');
const status = document.querySelector("#intake-status");
const confirmation = document.querySelector("#intake-confirmation");
const endpoint = inquiry.dataset.endpoint.trim();

if (/^https:[/][/]formspree[.]io[/]f[/][a-z0-9]+[/]?$/i.test(endpoint)) {
  inquiry.action = endpoint;
  send.disabled = false;
  status.textContent = "";

  inquiry.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (send.disabled || !inquiry.reportValidity()) return;

    send.disabled = true;
    send.textContent = "Sending…";
    status.textContent = "";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(inquiry),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Inquiry was not accepted.");
    } catch {
      status.textContent = "Your inquiry couldn’t be confirmed. Your entries are still here. Please try again.";
      return;
    } finally {
      send.disabled = false;
      send.textContent = "Send build inquiry";
    }

    inquiry.reset();
    status.textContent = "Thanks. Your build inquiry was submitted.";
    confirmation?.showModal?.();
  });
} else {
  status.textContent = "Online submissions are not available yet.";
}
