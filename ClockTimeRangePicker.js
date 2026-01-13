class ClockTimeRangePicker {

    constructor(selector, options = {}) {
        this.config = {
            autoClose: options.autoClose ?? true,
            minuteStep: options.minuteStep ?? 5,
            format24: options.format24 ?? false,
            output: options.output ?? "string" // "string" | "json"
        };

        document.querySelectorAll(selector).forEach(input => {
            this.init(input);
        });
    }

    init(input) {
        const wrapper = input.closest(".wrapper");
        if (!wrapper) return;

        const startHidden = wrapper.querySelector("input[name$='_start']");
        const endHidden   = wrapper.querySelector("input[name$='_end']");
        const picker = this.createPicker(wrapper);

        let step = "start";
        let mode = "hour";
        let hour = this.config.format24 ? 0 : 12;
        let minute = 0;
        let ampm = this.config.format24 ? null : "AM";
        let startTotal = 0;
        let startLabel = "";

        const clock = picker.querySelector(".clock");
        const hand  = picker.querySelector(".hand");
        const title = picker.querySelector(".title");
        const ampmBtn = picker.querySelector(".ampm");
        const modeBtn = picker.querySelector(".mode");
        const nextBtn = picker.querySelector(".next");
        const darkBtn = picker.querySelector(".dark");

        if (this.config.format24) ampmBtn.style.display = "none";

        const reset = () => {
            step = "start";
            mode = "hour";
            if (!this.config.format24) ampm = "AM";
            title.textContent = "Select START hour";
        };

        const openPicker = () => {
            document.querySelectorAll(".picker.open").forEach(p => {
                if (p !== picker) p.classList.remove("open");
            });
            picker.classList.add("open");
        };

        const closePicker = () => {
            picker.classList.remove("open");
            reset();
        };

        const toMinutes = () => {
            if (this.config.format24) return hour * 60 + minute;
            let h = hour % 12;
            if (ampm === "PM") h += 12;
            return h * 60 + minute;
        };

        const formatLabel = () => {
            const mm = String(minute).padStart(2, "0");
            if (this.config.format24) {
                return `${String(hour).padStart(2,"0")}:${mm}`;
            }
            return `${hour}:${mm} ${ampm}`;
        };

        const draw = () => {
            clock.querySelectorAll(".number").forEach(n => n.remove());

            if (mode === "hour") {
                const max = this.config.format24 ? 24 : 12;

                for (let i = 0; i < max; i++) {
                    const val = this.config.format24 ? i : i + 1;
                    const angle = (i * (360 / max) - 90) * Math.PI / 180;

                    const n = document.createElement("div");
                    n.className = "number";
                    n.textContent = this.config.format24
                        ? String(val).padStart(2,"0")
                        : val;

                    n.style.left = 110 + 85 * Math.cos(angle) - 15 + "px";
                    n.style.top  = 110 + 85 * Math.sin(angle) - 15 + "px";

                    n.onclick = () => {
                        hour = val;
                        hand.style.transform =
                            `rotate(${i * (360 / max)}deg)`;
                    };

                    clock.appendChild(n);
                }
            }

            if (mode === "minute") {
                for (let m = 0; m < 60; m += this.config.minuteStep) {
                    const angle = (m * 6 - 90) * Math.PI / 180;

                    const n = document.createElement("div");
                    n.className = "number";
                    n.textContent = String(m).padStart(2,"0");

                    n.style.left = 110 + 85 * Math.cos(angle) - 15 + "px";
                    n.style.top  = 110 + 85 * Math.sin(angle) - 15 + "px";

                    n.onclick = () => {
                        minute = m;
                        hand.style.transform = `rotate(${m * 6}deg)`;
                    };

                    clock.appendChild(n);
                }
            }
        };

        draw();

        /* OPEN */
        input.addEventListener("click", e => {
            e.stopPropagation();
            openPicker();
        });

        picker.addEventListener("click", e => e.stopPropagation());

        /* CONTROLS */
        ampmBtn.onclick = () => {
            if (!ampm) return;
            ampm = ampm === "AM" ? "PM" : "AM";
            ampmBtn.textContent = ampm;
        };

        darkBtn.onclick = () => picker.classList.toggle("dark");

        modeBtn.onclick = () => {
            mode = mode === "hour" ? "minute" : "hour";
            modeBtn.textContent = mode === "hour" ? "Minutes" : "Hours";
            title.textContent = `Select ${step.toUpperCase()} ${mode}`;
            draw();
        };

        nextBtn.onclick = () => {
            if (mode === "hour") {
                mode = "minute";
                draw();
                return;
            }

            const label = formatLabel();
            const total = toMinutes();

            if (step === "start") {
                startTotal = total;
                startLabel = label;
                step = "end";
                mode = "hour";
                title.textContent = "Select END hour";
                draw();
            } else {
                if (total <= startTotal) {
                    alert("End time must be later than start time");
                    return;
                }

                const result = {
                    start: startLabel,
                    end: label,
                    startMinutes: startTotal,
                    endMinutes: total
                };

                // UI value
                input.value = `${startLabel} – ${label}`;

                // JSON access
                input.valueJson = result;
                input.dataset.value = JSON.stringify(result);

                // Hidden inputs
                if (startHidden) {
                    startHidden.value = this.config.output === "json"
                        ? JSON.stringify(result)
                        : startLabel;
                }

                if (endHidden) {
                    endHidden.value = this.config.output === "json"
                        ? JSON.stringify(result)
                        : label;
                }

                if (this.config.autoClose) closePicker();
            }
        };

        document.addEventListener("click", e => {
            if (!this.config.autoClose) return;
            if (!wrapper.contains(e.target)) closePicker();
        });

        document.addEventListener("touchstart", e => {
            if (!this.config.autoClose) return;
            if (!wrapper.contains(e.target)) closePicker();
        });

        picker.addEventListener("keydown", e => {
            if (e.key === "Escape" && this.config.autoClose) closePicker();
        });
    }

    createPicker(wrapper) {
        wrapper.insertAdjacentHTML("beforeend", `
        <div class="picker" tabindex="0">
            <div class="title fw-bold text-center mb-2">Select START hour</div>
            <div class="clock">
                <div class="hand"></div>
                <div class="center"></div>
            </div>
            <div class="d-flex justify-content-between mt-2">
                <button type="button" class="btn btn-sm btn-outline-secondary ampm">AM</button>
                <button type="button" class="btn btn-sm btn-outline-secondary dark">🌙</button>
                <button type="button" class="btn btn-sm btn-outline-primary mode">Minutes</button>
                <button type="button" class="btn btn-sm btn-primary next">Next</button>
            </div>
        </div>
        `);
        return wrapper.querySelector(".picker");
    }
}

/* SAFE INIT */
document.addEventListener("DOMContentLoaded", () => {
    new ClockTimeRangePicker(".time-range-input", {
        format24: false,   // 12 or 24
        minuteStep: 15,   // 1, 5,10,15,30
        autoClose: true,
        output: "json"   // json or string
    });
});
