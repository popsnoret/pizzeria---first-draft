const img = document.querySelector(".scroll-img");
const startBottom = -10; // startposition längst upp
const endBottom = -50; // slutposition längst ner

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  // räkna ny bottom med clamp
  // här styr 200 hur snabbt den når slutposition
  let newBottom = startBottom - (scrollY / 200) * (startBottom - endBottom);

  // begränsa så den inte går över start eller under end
  newBottom = Math.min(startBottom, Math.max(endBottom, newBottom));

  img.style.bottom = `${newBottom}%`;
});
