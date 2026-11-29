// Об'єкт з даними (виводиться в консоль браузера F12)
const student = {
  name: "Акимов Даниїл",
  group: "22-ІСТ",
  lab: 8
};
console.log("Сторінка завантажена:", student);

// 1. Зміна стилів (перемикання темної теми по кліку)
const themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "Світла тема" : "Темна тема";
  console.log("Темна тема:", isDark);
});

// 2. Динамічне створення елементів (додавання нової навички)
const addBtn = document.getElementById("add-skill-btn");
const skillInput = document.getElementById("skill-input");
const tagsBox = document.getElementById("skill-tags");

addBtn.addEventListener("click", () => {
  const text = skillInput.value.trim();
  if (text === "") return;

  const span = document.createElement("span");
  span.textContent = text;
  tagsBox.appendChild(span);

  console.log("Додано навичку:", text);
  skillInput.value = "";
});

// 3. Обробка відправки форми контактів
const form = document.getElementById("contact-form");
const result = document.getElementById("form-result");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const userName = document.getElementById("user-name").value;
  result.textContent = `Дякуємо, ${userName}! Ваше повідомлення надіслано.`;
  console.log("Форму відправлено від:", userName);
  form.reset();
});