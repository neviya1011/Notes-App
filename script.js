const notes = document.querySelector(".notes");
const btnNote = document.querySelector(".add-note");

btnNote.addEventListener("click", () => {
    let note = document.createElement("div");
    note.classList.add("note");
    notes.appendChild(note);

    let text = document.createElement("textarea");
    text.classList.add("textarea");
    note.appendChild(text);

    let btnDelete = document.createElement("img");
    btnDelete.classList.add("btn-delete");
    btnDelete.src = "images/trash-can.png"
    note.appendChild(btnDelete);

    saveData()

});

notes.addEventListener("input", (e) => {
    if (e.target.tagName === "TEXTAREA") {
        saveData();
    }
});

notes.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-delete")) {
        e.target.parentElement.remove();
        saveData();
    }
});

function saveData() {
    const allTextareas = notes.querySelectorAll("textarea");

    allTextareas.forEach(textarea => {
        textarea.innerHTML = textarea.value;
    });

    localStorage.setItem("data", notes.innerHTML);
}

function showData() {
    notes.innerHTML = localStorage.getItem("data") || "";

    const allTextareas = notes.querySelectorAll("textarea");
    allTextareas.forEach(textarea => {
        textarea.value = textarea.innerHTML;
    });
}

showData();
