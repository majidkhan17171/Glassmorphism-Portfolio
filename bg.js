const backgrounds = [
  "url('/img/a2.jpg')",
  "url('/img/a3.jpg')",
  "url('/img/a4.jpg')",
  "url('/img/a5.jpg')",
  "url('/img/a6.jpg')",
  "url('/img/a7.jpg')",
  "url('/img/a8.jpg')",
  "url('/img/a9.jpg')",
  "url('/img/a10.jpg')",
  "url('/img/a11.jpg')",
  "url('/img/a12.jpg')",
  "url('/img/a13.jpg')",
  "url('/img/a14.jpg')",
];
let index = 0;

function changeBackground() {
  document.body.style.backgroundImage = backgrounds[index];
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundRepeat = "no-repeat";
  document.body.style.transition = "0.3s";

  index = (index + 1) % backgrounds.length;
}

document.getElementById("bgBtn").addEventListener("click", changeBackground);
