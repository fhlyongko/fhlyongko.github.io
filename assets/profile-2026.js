"use strict";
if (new URLSearchParams(location.search).get('from') === 'ko') {
  document.querySelectorAll('a[href^="../index.html"]').forEach(link => {
    link.href = '../ko.html' + link.hash;
  });
}
const printButton = document.getElementById("print-btn");
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}
