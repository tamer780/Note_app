const addBtn = document.getElementById("btn");
const notesContainer = document.querySelector(".notes_container");

function saveNotes() {
  localStorage.setItem("Notes", notesContainer.innerHTML);
}
function getNotes() {
  notesContainer.innerHTML = localStorage.getItem("Notes");
}
getNotes();

function addNote() {
  const divInput_box = document.createElement("div");
  divInput_box.className = "input_box";
  const input_box = document.createElement("p");
  input_box.setAttribute("contenteditable", "true");
  input_box.className = "input_text";
  divInput_box.appendChild(input_box); //<div>  <p>...</p>  </div>
  const divBtn = document.createElement("div");
  divBtn.className = "div_btn";
  const spanDel = document.createElement("span");
  spanDel.textContent = "Del";
  spanDel.className = "delete";

  divBtn.appendChild(spanDel); // <div> <span> Del</span> </div>
  divInput_box.appendChild(divBtn);
  notesContainer.appendChild(divInput_box);
  input_box.focus();
  saveNotes();
}
//event delegation
notesContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    e.target.closest(".input_box").remove();
    saveNotes();
  }
});
addBtn.addEventListener("click", addNote);
notesContainer.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.classList.contains("input_text")) {
    addNote();
    e.preventDefault();
    saveNotes();
  }
});
