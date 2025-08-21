// Dropdown toggle
const plusIcon = document.querySelector(".plus-icon");
const dropdown = document.querySelector(".dropdown");
plusIcon.addEventListener("click", () => {
  dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
});

// Modals
const createModal = document.getElementById("createModal");
const joinModal = document.getElementById("joinModal");

document.getElementById("createClass").addEventListener("click", () => {
  createModal.style.display = "flex";
  dropdown.style.display = "none";
});

document.getElementById("joinClass").addEventListener("click", () => {
  joinModal.style.display = "flex";
  dropdown.style.display = "none";
});

// Cancel buttons
document.getElementById("cancelCreate").addEventListener("click", () => {
  createModal.style.display = "none";
  clearErrors();
});

document.getElementById("cancelJoin").addEventListener("click", () => {
  joinModal.style.display = "none";
  clearErrors();
});

// Helper to clear error messages
function clearErrors() {
  document.querySelectorAll(".error").forEach(err => {
    err.style.display = "none";
  });
}

// Create class
document.getElementById("createBtn").addEventListener("click", () => {
  clearErrors();
  let valid = true;

  const inputs = [
    { el: document.getElementById("className") },
    { el: document.getElementById("classSection") },
    { el: document.getElementById("classSubject") },
    { el: document.getElementById("classRoom") }
  ];

  inputs.forEach(input => {
    const errorSpan = input.el.nextElementSibling;
    if (input.el.value === "") {
      errorSpan.textContent = "Please fill it";
      errorSpan.style.display = "block";
      valid = false;
    }
  });

  if (!valid) return;

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="dots">⋮</div>
    <h4>${inputs[0].el.value}</h4>
    <p>Section: ${inputs[1].el.value}</p>
    <p>Subject: ${inputs[2].el.value}</p>
    <p>Room: ${inputs[3].el.value}</p>
  `;
  document.getElementById("cardsContainer").appendChild(card);

  createModal.style.display = "none";
});

// Join class
document.getElementById("joinBtn").addEventListener("click", () => {
  clearErrors();
  let valid = true;

  const codeInput = document.getElementById("classCode");
  const errorSpan = codeInput.nextElementSibling;
  if (codeInput.value === "") {
    errorSpan.textContent = "Please fill it";
    errorSpan.style.display = "block";
    valid = false;
  }

  if (!valid) return;

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="dots">⋮</div>
    <h4>Joined Class</h4>
    <p>Class Code: ${codeInput.value}</p>
  `;
  document.getElementById("cardsContainer").appendChild(card);

  joinModal.style.display = "none";
});
