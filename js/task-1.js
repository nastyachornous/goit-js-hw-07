const allItems = document.querySelectorAll("#categories li.item");

console.log(`Number of categories: ${allItems.length}`);

allItems.forEach((item) => {
  const title = item.querySelector("h2");
  const elements = item.querySelectorAll("ul li");

  console.log(`Category: ${title.textContent}`);
  console.log(`Elements: ${elements.length}`);
});