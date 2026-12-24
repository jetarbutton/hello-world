const greeting = document.querySelector<HTMLHeadingElement>("#greeting")!;
const nameInput = document.querySelector<HTMLInputElement>("#name")!;

function updateGreeting(): void {
  const name = nameInput.value.trim() || "World";
  greeting.textContent = `Hello, ${name}!`;
}

nameInput.addEventListener("input", updateGreeting);
updateGreeting();
