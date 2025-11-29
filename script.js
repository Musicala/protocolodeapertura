// Clave para guardar el estado en el navegador
const STORAGE_KEY = "musicala_protocolo_apertura_v1";

document.addEventListener("DOMContentLoaded", () => {
    const checkboxes = Array.from(
        document.querySelectorAll('.checklist input[type="checkbox"]')
    );
    const progressText = document.getElementById("progress-text");
    const progressBarFill = document.getElementById("progress-bar-fill");
    const markAllBtn = document.getElementById("mark-all");
    const resetBtn = document.getElementById("reset-checklist");

    // Cargar estado guardado (si existe)
    const savedState = loadState();
    if (savedState) {
        checkboxes.forEach((cb) => {
            const id = cb.getAttribute("data-id");
            if (savedState[id]) {
                cb.checked = true;
                toggleCompletedClass(cb, true);
            }
        });
    }

    // Actualizar progreso inicial
    updateProgress();

    // Escuchar cambios en los checkboxes
    checkboxes.forEach((cb) => {
        cb.addEventListener("change", () => {
            toggleCompletedClass(cb, cb.checked);
            saveState(checkboxes);
            updateProgress();
        });
    });

    // Botón: marcar todo como hecho
    markAllBtn.addEventListener("click", () => {
        checkboxes.forEach((cb) => {
            cb.checked = true;
            toggleCompletedClass(cb, true);
        });
        saveState(checkboxes);
        updateProgress();
    });

    // Botón: reiniciar checklist
    resetBtn.addEventListener("click", () => {
        checkboxes.forEach((cb) => {
            cb.checked = false;
            toggleCompletedClass(cb, false);
        });
        saveState(checkboxes);
        updateProgress();
    });

    function updateProgress() {
        const total = checkboxes.length;
        const done = checkboxes.filter((cb) => cb.checked).length;
        const percent = total === 0 ? 0 : Math.round((done / total) * 100);

        progressText.textContent = `${done} de ${total} pasos completados`;
        progressBarFill.style.width = `${percent}%`;
    }

    function toggleCompletedClass(checkbox, checked) {
        const li = checkbox.closest("li");
        if (!li) return;
        if (checked) {
            li.classList.add("completed");
        } else {
            li.classList.remove("completed");
        }
    }

    function saveState(checkboxes) {
        const state = {};
        checkboxes.forEach((cb) => {
            const id = cb.getAttribute("data-id");
            state[id] = cb.checked;
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    function loadState() {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        try {
            return JSON.parse(raw);
        } catch (e) {
            console.error("Error al leer estado guardado:", e);
            return null;
        }
    }
});
