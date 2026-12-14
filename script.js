(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const nombre = (document.getElementById("nombre")?.value || "").trim();
      const correo = (document.getElementById("correo")?.value || "").trim();
      const mensaje = (document.getElementById("mensaje")?.value || "").trim();

      const subject = encodeURIComponent("Consulta desde nubea.site - " + (nombre || "Cliente"));
      const body = encodeURIComponent(
        "Nombre: " + nombre + "\n" +
        "Correo: " + correo + "\n\n" +
        "Mensaje:\n" + mensaje
      );

      window.location.href = "mailto:administracion@nubea.site?subject=" + subject + "&body=" + body;
    });
  }
})();
