// ─── Tabs ────────────────────────────────────────────────────────────────────
function toggleMoreSections(button) {
  const nav = button.closest(".tabs");
  if (!nav) return;
  const isOpen = nav.classList.toggle("more-open");
  button.setAttribute("aria-expanded", String(isOpen));
}

function cerrarMasSecciones() {
  const nav = document.querySelector(".tabs");
  const button = document.getElementById("tab-mas");
  if (!nav || !button) return;
  nav.classList.remove("more-open");
  button.setAttribute("aria-expanded", "false");
}

function cambiarTab(id, btn) {
  const nav = document.querySelector(".tabs");
  const moreButton = document.getElementById("tab-mas");
  const targetBtn = btn || document.getElementById("tab-" + id) || document.querySelector(`.tab[onclick*="'${id}'"]`);

  document.querySelectorAll(".tabs .tab").forEach((tab) => tab.classList.remove("active"));
  document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("active"));
  nav?.classList.remove("more-open", "has-more-active");
  moreButton?.setAttribute("aria-expanded", "false");

  if (targetBtn) {
    targetBtn.classList.add("active");
    if (targetBtn.closest(".tab-more-items")) {
      moreButton?.classList.add("active");
      nav?.classList.add("has-more-active");
    }
  }

  const panel = document.getElementById("panel-" + id);
  if (panel) panel.classList.add("active");

  if (typeof actualizarSeccion === "function") {
    actualizarSeccion(id);
  }
}

document.addEventListener("click", (event) => {
  if (!event.target.closest(".tabs")) cerrarMasSecciones();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const button = document.getElementById("tab-mas");
  const wasOpen = button?.getAttribute("aria-expanded") === "true";
  cerrarMasSecciones();
  if (wasOpen) button?.focus();
});

// ─── Formulario ──────────────────────────────────────────────────────────────
function limpiarForm() {
  ["f-nombre", "f-tel", "f-tipo", "f-notas", "f-fecha"].forEach(
    (id) => (document.getElementById(id).value = ""),
  );

  document.getElementById("f-estatus").value = "Interesado";
  refrescarCustomSelect("f-tipo");
  refrescarCustomSelect("f-estatus");

  editandoId = null;

  document.getElementById("btn-text").textContent = "Guardar prospecto";
  const cancelar = document.getElementById("btn-cancelar");
  if (cancelar) cancelar.hidden = true;

  document.getElementById("f-nombre").focus();
}

function cancelarEdicion() {
  if (editandoId === null) return;
  limpiarForm();
  cambiarTab("lista", document.getElementById("tab-lista"));
  toast("Edición cancelada; no se guardaron los cambios.", "ok");
}

window.cambiarTab = cambiarTab;
window.toggleMoreSections = toggleMoreSections;
window.limpiarForm = limpiarForm;
window.cancelarEdicion = cancelarEdicion;
