const textInput = document.querySelector("#text-input");
const charCount = document.querySelector("#char-count");
const Max_Length = 50;

textInput.addEventListener("input", () => {
  let text = textInput.value;
  if (text.length > Max_Length) {
    text = text.slice(0, Max_Length);
    textInput.value = text;
  }
  const count = text.length;
  charCount.textContent = `Character Count: ${count}/50`;
  if (count === Max_Length) {
    charCount.classList.add("red");
  } else {
    charCount.classList.remove("red");
  }
});
