/* Tools: tasks, notes, countdown (saved in this browser only) */

(function () {
    const KEYS = {
        todo: "tools_todo",
        notes: "tools_notes",
        countdown: "tools_countdown"
    };

    function load(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch {
            return fallback;
        }
    }

    function save(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch {
            return false;
        }
    }

    const toolsStatus = document.getElementById("tools-status");

    function status(text) {
        if (toolsStatus) {
            toolsStatus.textContent = text;
        }
    }

    function log(text) {
        if (typeof addLog === "function") {
            addLog(text);
        }
    }

    function setError(box, input, message) {
        box.textContent = message;
        box.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.focus();
    }

    function clearError(box, input) {
        box.textContent = "";
        box.hidden = true;
        input.removeAttribute("aria-invalid");
    }

    function makeId() {
        return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    }

    /* ---------- Tasks ---------- */

    const todoInput = document.getElementById("todo-input");
    const todoAdd = document.getElementById("todo-add");
    const todoList = document.getElementById("todo-list");
    const todoCount = document.getElementById("todo-count");
    const todoClear = document.getElementById("todo-clear");
    const todoError = document.getElementById("todo-error");

    function cleanTodos(data) {
        if (!Array.isArray(data)) {
            return [];
        }

        return data
            .filter((item) => item && typeof item.text === "string" && item.text.trim())
            .slice(0, 200)
            .map((item) => ({
                id: typeof item.id === "string" ? item.id : makeId(),
                text: item.text.slice(0, 120),
                done: item.done === true
            }));
    }

    let todos = cleanTodos(load(KEYS.todo, []));

    function renderTodos() {
        todoList.textContent = "";

        if (!todos.length) {
            const empty = document.createElement("li");
            empty.className = "tools-empty";
            empty.textContent = "nothing here yet";
            todoList.appendChild(empty);
        }

        todos.forEach((item) => {
            const li = document.createElement("li");
            li.className = "todo-item" + (item.done ? " is-done" : "");

            const label = document.createElement("label");
            const check = document.createElement("input");
            check.type = "checkbox";
            check.checked = item.done;
            check.addEventListener("change", () => {
                item.done = check.checked;
                save(KEYS.todo, todos);
                renderTodos();
            });

            const text = document.createElement("span");
            text.textContent = item.text;
            label.append(check, text);

            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "tools-remove";
            remove.setAttribute("aria-label", "Delete task");
            remove.textContent = "×";
            remove.addEventListener("click", () => {
                todos = todos.filter((entry) => entry.id !== item.id);
                save(KEYS.todo, todos);
                renderTodos();
            });

            li.append(label, remove);
            todoList.appendChild(li);
        });

        const open = todos.filter((item) => !item.done).length;
        todoCount.textContent = `${open} open`;
    }

    function addTodo() {
        const text = todoInput.value.replace(/\s+/g, " ").trim();

        if (!text) {
            setError(todoError, todoInput, "Write a task first.");
            return;
        }

        if (todos.length >= 200) {
            setError(todoError, todoInput, "Task limit reached (200). Clear some done tasks.");
            return;
        }

        clearError(todoError, todoInput);
        todos.unshift({ id: makeId(), text: text.slice(0, 120), done: false });
        save(KEYS.todo, todos);
        todoInput.value = "";
        renderTodos();
        log("task added");
    }

    todoInput.addEventListener("input", () => clearError(todoError, todoInput));
    todoAdd.addEventListener("click", addTodo);
    todoInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            addTodo();
        }
    });
    todoClear.addEventListener("click", () => {
        todos = todos.filter((item) => !item.done);
        save(KEYS.todo, todos);
        renderTodos();
    });

    /* ---------- Notes ---------- */

    const notesArea = document.getElementById("notes-area");
    const notesStatus = document.getElementById("notes-status");
    const notesCount = document.getElementById("notes-count");
    let notesTimer = null;

    const savedNotes = load(KEYS.notes, "");
    notesArea.value = typeof savedNotes === "string" ? savedNotes.slice(0, 5000) : "";

    function updateNotesCount() {
        notesCount.textContent = `${notesArea.value.length} / 5000`;
    }

    updateNotesCount();

    notesArea.addEventListener("input", () => {
        updateNotesCount();
        notesStatus.textContent = "saving…";
        window.clearTimeout(notesTimer);
        notesTimer = window.setTimeout(() => {
            notesStatus.textContent = save(KEYS.notes, notesArea.value)
                ? "saved locally"
                : "could not save";
        }, 400);
    });

    /* ---------- Countdown ---------- */

    const cdName = document.getElementById("cd-name");
    const cdDate = document.getElementById("cd-date");
    const cdAdd = document.getElementById("cd-add");
    const cdList = document.getElementById("cd-list");
    const cdError = document.getElementById("cd-error");

    function parseDate(value) {
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");

        if (!match) {
            return null;
        }

        const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
        return Number.isNaN(date.getTime()) ? null : date;
    }

    function cleanCountdowns(data) {
        if (!Array.isArray(data)) {
            return [];
        }

        return data
            .filter((item) => item && typeof item.name === "string" && parseDate(item.date))
            .slice(0, 50)
            .map((item) => ({
                id: typeof item.id === "string" ? item.id : makeId(),
                name: item.name.slice(0, 40),
                date: item.date
            }));
    }

    let countdowns = cleanCountdowns(load(KEYS.countdown, []));

    function daysLeft(dateString) {
        const target = parseDate(dateString);
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        return Math.round((target - today) / 86400000);
    }

    function describeDays(days) {
        if (days === 0) {
            return "today";
        }

        if (days === 1) {
            return "tomorrow";
        }

        if (days === -1) {
            return "yesterday";
        }

        return days > 0 ? `in ${days} days` : `${Math.abs(days)} days ago`;
    }

    function renderCountdowns() {
        cdList.textContent = "";

        if (!countdowns.length) {
            const empty = document.createElement("li");
            empty.className = "tools-empty";
            empty.textContent = "no events yet";
            cdList.appendChild(empty);
            return;
        }

        const sorted = [...countdowns].sort((a, b) => {
            const da = daysLeft(a.date);
            const db = daysLeft(b.date);
            const pa = da < 0 ? 1 : 0;
            const pb = db < 0 ? 1 : 0;
            return pa - pb || (pa ? db - da : da - db);
        });

        sorted.forEach((item) => {
            const days = daysLeft(item.date);
            const li = document.createElement("li");
            li.className = "cd-item" + (days < 0 ? " is-past" : "");

            const copy = document.createElement("div");
            copy.className = "cd-copy";

            const name = document.createElement("strong");
            name.textContent = item.name || "untitled";

            const date = document.createElement("small");
            date.textContent = item.date;

            copy.append(name, date);

            const when = document.createElement("span");
            when.className = "cd-when";
            when.textContent = describeDays(days);

            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "tools-remove";
            remove.setAttribute("aria-label", "Delete event");
            remove.textContent = "×";
            remove.addEventListener("click", () => {
                countdowns = countdowns.filter((entry) => entry.id !== item.id);
                save(KEYS.countdown, countdowns);
                renderCountdowns();
            });

            li.append(copy, when, remove);
            cdList.appendChild(li);
        });
    }

    function addCountdown() {
        const name = cdName.value.replace(/\s+/g, " ").trim();
        const date = parseDate(cdDate.value);

        if (!name) {
            setError(cdError, cdName, "Give the event a name.");
            return;
        }

        if (!date) {
            setError(cdError, cdDate, "Pick a valid date.");
            return;
        }

        if (date.getFullYear() < 1970 || date.getFullYear() > 2100) {
            setError(cdError, cdDate, "Pick a date between 1970 and 2100.");
            return;
        }

        if (countdowns.length >= 50) {
            setError(cdError, cdName, "Event limit reached (50). Delete an old one first.");
            return;
        }

        clearError(cdError, cdName);
        clearError(cdError, cdDate);
        countdowns.push({ id: makeId(), name: name.slice(0, 40), date: cdDate.value });
        save(KEYS.countdown, countdowns);
        cdName.value = "";
        cdDate.value = "";
        renderCountdowns();
        log("countdown added");
    }

    cdName.addEventListener("input", () => clearError(cdError, cdName));
    cdDate.addEventListener("input", () => clearError(cdError, cdDate));
    cdAdd.addEventListener("click", addCountdown);
    cdName.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            addCountdown();
        }
    });

    /* ---------- Backup ---------- */

    window.exportToolsData = function () {
        const payload = {
            app: "mjal.lol tools",
            version: 1,
            exported: new Date().toISOString(),
            todo: todos,
            notes: notesArea.value,
            countdown: countdowns
        };

        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "mjal-tools-backup.json";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        log("backup exported");
        status("Backup downloaded.");
    };

    const importInput = document.getElementById("tools-import");

    importInput.addEventListener("change", () => {
        const file = importInput.files && importInput.files[0];
        importInput.value = "";

        if (!file) {
            return;
        }

        if (file.size > 1024 * 1024) {
            log("import failed: file too large");
            status("Import failed: file is larger than 1 MB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            try {
                const data = JSON.parse(String(reader.result));

                if (!data || data.app !== "mjal.lol tools") {
                    throw new Error("wrong file");
                }

                todos = cleanTodos(data.todo);
                countdowns = cleanCountdowns(data.countdown);
                notesArea.value = typeof data.notes === "string" ? data.notes.slice(0, 5000) : "";

                save(KEYS.todo, todos);
                save(KEYS.countdown, countdowns);
                save(KEYS.notes, notesArea.value);

                updateNotesCount();
                renderTodos();
                renderCountdowns();
                log("backup imported");
                status("Backup imported.");
            } catch {
                log("import failed: invalid file");
                status("Import failed: this is not a valid backup file.");
            }
        };

        reader.onerror = () => {
            log("import failed: could not read file");
            status("Import failed: could not read the file.");
        };
        reader.readAsText(file);
    });

    renderTodos();
    renderCountdowns();
})();
