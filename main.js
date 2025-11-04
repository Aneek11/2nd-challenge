const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("birthday");
const errors = document.querySelectorAll(".error");

function showError(input, message) {
  const field = input.parentElement;
  const errorText = field.querySelector(".error");
  const label = field.querySelector("label");

  input.classList.add("invalid");
  label.style.color = "hsl(0, 100%, 67%)"; 
  errorText.textContent = message;
}

function clearErrors() {
  errors.forEach((e) => (e.textContent = ""));
  document.querySelectorAll("input").forEach((input) => {
    input.classList.remove("invalid");
    input.parentElement.querySelector("label").style.color = "#7f7f7f";
  });
}

function calculateAge() {
  clearErrors();

  const day = +dayInput.value;
  const month = +monthInput.value;
  const year = +yearInput.value;

  const today = new Date();
  const currentYear = today.getFullYear();

  
  let valid = true;

  if (!day) {
    showError(dayInput, "This field is required");
    valid = false;
  }
  if (!month) {
    showError(monthInput, "This field is required");
    valid = false;
  }
  if (!year) {
    showError(yearInput, "This field is required");
    valid = false;
  }

  if (!valid) return;

  
  if (day < 1 || day > 31) {
    showError(dayInput, "Must be a valid day");
    valid = false;
  }
  if (month < 1 || month > 12) {
    showError(monthInput, "Must be a valid month");
    valid = false;
  }
  if (year > currentYear) {
    showError(yearInput, "Must be in the past");
    valid = false;
  }

  if (!valid) return;

  const birthDate = new Date(year, month - 1, day);
  if (
    birthDate.getDate() !== day ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getFullYear() !== year
  ) {
    showError(dayInput, "Must be a valid date");
    valid = false;
  }

  if (!valid) return;

  let ageYears = today.getFullYear() - year;
  let ageMonths = today.getMonth() - (month - 1);
  let ageDays = today.getDate() - day;

  if (ageDays < 0) {
    const lastMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    ageDays += lastMonthDays;
    ageMonths--;
  }
  if (ageMonths < 0) {
    ageMonths += 12;
    ageYears--;
  }

  document.getElementById("years-num").textContent = ageYears;
  document.getElementById("months-num").textContent = ageMonths;
  document.getElementById("days-num").textContent = ageDays;
}

document.getElementById("calculateBtn").addEventListener("click", (e) => {
  e.preventDefault();
  calculateAge();
});
