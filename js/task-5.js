function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, '0')}`;
}

const btn = document.querySelector("button.change-color");
const color = document.querySelector("span.color");

btn.addEventListener("click", () => {
  const colorNew = getRandomHexColor();

  document.body.style.backgroundColor = colorNew;

  color.textContent = colorNew;
});