const themeToggleBtn = document.querySelector(".theme-toggle");
const body = document.body;

themeToggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  body.classList.toggle("light");

  
  if (body.classList.contains("dark")) {
    themeToggleBtn.textContent = "Light Mode";
  } else {
    themeToggleBtn.textContent = "Dark Mode";
  }
});


const editBtn = document.getElementById("edit-about");
const aboutText = document.getElementById("about-text");
let editing = false;

editBtn.addEventListener("click", () => {
  if (!editing) {
    
    aboutText.contentEditable = "true";
    aboutText.style.border = "1px dashed gray";
    editBtn.textContent = "Save";
    editing = true;
  } else {
    
    aboutText.contentEditable = "false";
    aboutText.style.border = "none";
    editBtn.textContent = "Edit";
    editing = false;
  }
});