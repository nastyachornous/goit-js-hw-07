const input = document.querySelector("#name-input");
const span = document.querySelector("#name-output");

input.addEventListener("input", (event) => {
  const name = event.target.value.trim();

  if (name !== "") {
    span.textContent = name;
  } else {
    span.textContent = "Anonymous";
  }
});