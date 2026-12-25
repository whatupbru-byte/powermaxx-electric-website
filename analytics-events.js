/* PowerMaxx Electric GA4 lead interaction tracking.
   Requires the site's existing GA4 gtag configuration. */
(function () {
  function track(name, parameters) {
    if (typeof window.gtag === "function") {
      window.gtag("event", name, Object.assign({
        transport_type: "beacon",
        page_path: window.location.pathname
      }, parameters || {}));
    }
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href^="tel:"]');
    if (!link) return;
    track("phone_call_click", {
      link_url: link.getAttribute("href"),
      link_text: (link.textContent || "").trim().slice(0, 80)
    });
  });

  if (window.location.pathname === "/thanks.html") {
    track("generate_lead", { method: "website_quote_form" });
  }
})();
