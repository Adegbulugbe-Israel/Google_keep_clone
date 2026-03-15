'use strict';

let keepNotes = JSON.parse(localStorage.getItem('keepNotes')) || [];

const mainHeaderInput = document.querySelector('.note-title-input');
const subHeaderInput = document.querySelector('.note-body-input');
const formFooter = document.querySelector('.note-form-footer');
const noteForm = document.querySelector('.create-note-container');
const saveBtn = document.querySelector('.close-btn'); // Renamed variable to avoid confusion


subHeaderInput.addEventListener("focus", () => {
    mainHeaderInput.classList.remove('hidden');
    formFooter.classList.remove('hidden');
});

document.addEventListener('click', (event) => {
    const isClickedInside = noteForm.contains(event.target);
    if (!isClickedInside){
        mainHeaderInput.classList.add('hidden');
        formFooter.classList.add('hidden');
    }
});

saveBtn.addEventListener("click", (event) => {
    event.preventDefault();
    saveNotes();
});

function saveNotes() {
    const noteTitle = mainHeaderInput.value.trim();
    const noteBody = subHeaderInput.value.trim();
    if (noteTitle !== "" || noteBody !== "") {
        keepNotes.push({
            title: noteTitle,
            body: noteBody
        });
        saveToLocalStorage();
        mainHeaderInput.value = "";
        subHeaderInput.value = "";
        
        displayNotes();
    }
}

// CRITICAL: Added the missing helper function
function saveToLocalStorage() {
    localStorage.setItem('keepNotes', JSON.stringify(keepNotes));
}

function displayNotes() {
    const notesGrid = document.querySelector(".notes-grid")
    if (!notesGrid) return;

    notesGrid.innerHTML = "";

    keepNotes.forEach((note, index) => {
        const noteCard = document.createElement("div");
        noteCard.classList.add("note-card");

        noteCard.innerHTML = `
        <div class = "note-content">
            ${note.title ? `<h3>${note.title}</h3>` : ""}
            <p>${note.body}</p>
        </div>

        <div class="note-footer">
            <button class="icon-btn-small"><span class="material-icons-outlined">add_alert</span></button>
            <button class="icon-btn-small"><span class="material-icons-outlined">person_add</span></button>
            <button class="icon-btn-small"><span class="material-icons-outlined">palette</span></button>
            <button class="icon-btn-small"><span class="material-icons-outlined">image</span></button>
            <button class="icon-btn-small"><span class="material-icons-outlined">archive</span></button>
            <button class="icon-btn-small"><span class="material-icons-outlined">more_vert</span></button>
        </div>

        `;
        notesGrid.appendChild(noteCard);
    });
}

// Initial render
displayNotes();