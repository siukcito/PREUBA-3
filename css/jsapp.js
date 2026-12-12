document.addEventListener("DOMContentLoaded", () => {
  // 1. Persistencia de accesibilidad (tamaño de fuente y alto contraste)
  let fontSize = Number(localStorage.getItem("hci_font_size")) || 16;
  document.documentElement.style.setProperty("--base-size", `${fontSize}px`);

  if (localStorage.getItem("hci_contrast") === "1") {
    document.body.classList.add("high-contrast");
  }

  document.querySelectorAll("[data-font]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const delta = Number(btn.dataset.font);
      fontSize = Math.min(22, Math.max(14, fontSize + delta));
      document.documentElement.style.setProperty("--base-size", `${fontSize}px`);
      localStorage.setItem("hci_font_size", String(fontSize));
    });
  });

  const contrastBtn = document.getElementById("toggle-contrast");
  if (contrastBtn) {
    contrastBtn.addEventListener("click", () => {
      document.body.classList.toggle("high-contrast");
      const active = document.body.classList.contains("high-contrast") ? "1" : "0";
      localStorage.setItem("hci_contrast", active);
    });
  }

  // 2. Revelación progresiva (¿Por qué me lo sugieren? / Glosario / Privacidad)
  document.querySelectorAll("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.toggle);
      if (!target) return;
      const isHidden = target.classList.toggle("hidden");
      btn.setAttribute("aria-expanded", String(!isHidden));
    });
  });

  // 3. Control de IA en Segmento 1 (Aceptar / Descartar / Deshacer)
  const estadoIa1 = document.getElementById("estado-ia-1");
  const btnAceptar = document.getElementById("btn-aceptar-ia");
  const btnDescartar = document.getElementById("btn-descartar-ia");
  const btnDeshacer = document.getElementById("btn-deshacer-ia");

  if (estadoIa1 && btnAceptar && btnDescartar && btnDeshacer) {
    btnAceptar.addEventListener("click", () => {
      estadoIa1.textContent = "Estado: Agregado a tu plan por tu confirmación.";
    });
    btnDescartar.addEventListener("click", () => {
      estadoIa1.textContent = "Estado: Sugerencia descartada. Puedes deshacer si cambias de opinión.";
    });
    btnDeshacer.addEventListener("click", () => {
      estadoIa1.textContent = "Estado: Acción revertida. Pendiente de tu decisión.";
    });
  }

  // Recordatorio + Formulario sin reenvío duplicado
  const btnRecordar = document.getElementById("btn-recordar");
  const estadoRecordar = document.getElementById("estado-recordar");
  if (btnRecordar && estadoRecordar) {
    btnRecordar.addEventListener("click", () => {
      estadoRecordar.classList.remove("hidden");
      estadoRecordar.textContent = "Recordatorio activado: te avisaremos 24 horas antes del cierre.";
    });
  }

  const formRapido = document.getElementById("form-rapido");
  const estadoEnvio = document.getElementById("estado-envio-u1");
  const btnEnviar = document.getElementById("btn-enviar-u1");
  if (formRapido && estadoEnvio && btnEnviar) {
    formRapido.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!formRapido.checkValidity()) {
        estadoEnvio.classList.remove("hidden");
        estadoEnvio.textContent = "Por favor verifica tu nombre y correo válido antes de enviar.";
        return;
      }
      estadoEnvio.classList.remove("hidden");
      estadoEnvio.textContent = "Estado: Recibida correctamente. Ya registramos tu envío (reenvío bloqueado).";
      btnEnviar.disabled = true;
    });
  }

  // 4. Recálculo en vivo de afinidad IA en Segmento 2
  const skillChecks = document.querySelectorAll(".skill-check");
  const afinidadValor = document.getElementById("afinidad-valor");
  if (skillChecks.length && afinidadValor) {
    const actualizarAfinidad = () => {
      let total = 0;
      skillChecks.forEach((chk) => {
        if (chk.checked) total += Number(chk.value);
      });
      afinidadValor.textContent = `${total}%`;
    };
    skillChecks.forEach((chk) => chk.addEventListener("change", actualizarAfinidad));
  }

  const estadoReq = document.getElementById("estado-req");
  const btnContinuar = document.getElementById("btn-continuar-igual");
  const btnReforzar = document.getElementById("btn-reforzar");
  if (estadoReq && btnContinuar && btnReforzar) {
    btnContinuar.addEventListener("click", () => {
      estadoReq.classList.remove("hidden");
      estadoReq.textContent = "Decisión registrada: continuaste bajo tu propio criterio.";
    });
    btnReforzar.addEventListener("click", () => {
      estadoReq.classList.remove("hidden");
      estadoReq.textContent = "Ruta abierta: revisa el módulo recomendado antes de postular.";
    });
  }

  // 5. Interfaz emergente de voz con confirmación en Segmento 3
  const inputBusqueda = document.getElementById("busqueda-simple");
  const btnVoz = document.getElementById("btn-simular-voz");
  const btnBuscar = document.getElementById("btn-buscar-simple");
  const feedbackVoz = document.getElementById("feedback-voz");
  const btnLeer = document.getElementById("btn-leer-voz");

  if (btnVoz && inputBusqueda && feedbackVoz) {
    btnVoz.addEventListener("click", () => {
      inputBusqueda.value = "Asistente administrativo";
      feedbackVoz.classList.remove("hidden");
      feedbackVoz.textContent = "Entendimos: «Asistente administrativo». Puedes corregirlo arriba antes de buscar.";
    });
  }

  if (btnBuscar && inputBusqueda && feedbackVoz) {
    btnBuscar.addEventListener("click", () => {
      const q = inputBusqueda.value.trim() || "todas las opciones";
      feedbackVoz.classList.remove("hidden");
      feedbackVoz.textContent = `Mostrando resultados claros para: «${q}».`;
    });
  }

  if (btnLeer) {
    btnLeer.addEventListener("click", () => {
      if ("speechSynthesis" in window) {
        const msg = new SpeechSynthesisUtterance(document.querySelector("main").innerText.slice(0, 260));
        msg.lang = "es-ES";
        window.speechSynthesis.speak(msg);
      }
    });
  }
});