// Step 1: Get elements from HTML
const app = document.getElementById("app");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");

// Step 2: Get saved notes from localStorage or create empty array
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Step 3: Display existing notes
notes.forEach(showNote);

// Function to create and show a note
function showNote(text) {
  const textarea = document.createElement("textarea");
  textarea.classList.add("note");
  textarea.value = text;

  // Auto resize as you type
  textarea.addEventListener("input", function () {
    this.style.height = "auto";
    this.style.height = this.scrollHeight + "px";
    updateNotes();
  });

  // Double click to delete note
  textarea.addEventListener("dblclick", function () {
    const confirmDelete = confirm("Do you want to delete this note?");
    if (confirmDelete) {
      app.removeChild(textarea);
      notes = notes.filter((n) => n !== textarea.value);
      saveNotes();
    }
  });

  // Insert before the add button
  app.insertBefore(textarea, addBtn);
}

// Add new note
addBtn.addEventListener("click", function () {
  showNote("");
  notes.push("");
  saveNotes();
});

// Update all notes when typing
function updateNotes() {
  const allNotes = document.querySelectorAll(".note");
  notes = Array.from(allNotes).map((n) => n.value);
  saveNotes();
}

// Save notes to localStorage
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Clear all notes
clearBtn.addEventListener("click", function () {
  const confirmClear = confirm("Do you want to delete ALL notes?");
  if (confirmClear) {
    localStorage.removeItem("notes");
    document.querySelectorAll(".note").forEach((n) => n.remove());
    notes = [];
  }
});
