"use strict";
const printButton = document.getElementById("print-btn");
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}
