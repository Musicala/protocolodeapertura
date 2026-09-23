// Control de interacción para el Protocolo de Apertura - Musicala
// Sin almacenamiento / historial: cada apertura o recarga inicia limpia.

document.addEventListener("DOMContentLoaded", () => {
    const checkboxes = Array.from(
        document.querySelectorAll('.checklist input[type="checkbox"]')
    );
    const progressText = document.getElementById("progress-text");
    const progressPercent = document.getElementById("progress-percent");
    const progressBarFill = document.getElementById("progress-bar-fill");
    const progressBar = document.querySelector(".progress-bar");
    const completionBanner = document.getElementById("completion-banner");
    const markAllBtn = document.getElementById("mark-all");
    const resetBtn = document.getElementById("reset-checklist");

    // Limpiar cualquier residuo de versiones anteriores en el navegador
    try {
        localStorage.removeItem("musicala_protocolo_apertura_v1");
    } catch (e) {
        // En caso de modo incógnito restrictivo
    }

    // Inicializar progreso dinámicamente con la cantidad real de pasos
    updateProgress();

    // Eventos en cada checkbox
    checkboxes.forEach((cb) => {
        cb.addEventListener("change", () => {
            toggleItemState(cb, cb.checked);
            updateProgress();
        });
    });

    // Botón: Marcar todo como hecho
    markAllBtn.addEventListener("click", () => {
        checkboxes.forEach((cb) => {
            cb.checked = true;
            toggleItemState(cb, true);
        });
        updateProgress();
    });

    // Botón: Reiniciar checklist
    resetBtn.addEventListener("click", () => {
        checkboxes.forEach((cb) => {
            cb.checked = false;
            toggleItemState(cb, false);
        });
        updateProgress();
    });

    function toggleItemState(checkbox, isChecked) {
        const item = checkbox.closest(".checklist-item");
        if (!item) return;

        if (isChecked) {
            item.classList.add("completed");
        } else {
            item.classList.remove("completed");
        }
    }

    function updateProgress() {
        const total = checkboxes.length;
        const done = checkboxes.filter((cb) => cb.checked).length;
        const percent = total === 0 ? 0 : Math.round((done / total) * 100);

        if (progressText) {
            progressText.textContent = `${done} de ${total} pasos`;
        }

        if (progressPercent) {
            progressPercent.textContent = `${percent}%`;
        }

        if (progressBarFill) {
            progressBarFill.style.width = `${percent}%`;
        }

        if (progressBar) {
            progressBar.setAttribute("aria-valuenow", percent);
        }

        // Mostrar felicitación cuando esté al 100%
        if (completionBanner) {
            if (done === total && total > 0) {
                completionBanner.classList.remove("hidden");
            } else {
                completionBanner.classList.add("hidden");
            }
        }
    }
});
