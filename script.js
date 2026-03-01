// ===============================
// Q1 – Double Click Event
// ===============================
let para = document.getElementById("doubleClickPara");

if (para) {
  para.addEventListener("dblclick", function () {
    para.style.color = "red";
  });
}


// ===============================
// Q2 – Mouseover + Mouseout
// ===============================
let box = document.getElementById("hoverBox");

if (box) {
  box.addEventListener("mouseover", function () {
    box.style.backgroundColor = "blue";
  });

  box.addEventListener("mouseout", function () {
    box.style.backgroundColor = "white";
  });
}


// ===============================
// Q3 – Keydown Counter
// ===============================
let keyInput = document.getElementById("keyCounterInput");
let keyCountDisplay = document.getElementById("keyCount");
let keyCount = 0;

if (keyInput && keyCountDisplay) {
  keyInput.addEventListener("keydown", function () {
    keyCount++;
    keyCountDisplay.innerText = "Keys Pressed: " + keyCount;
  });
}


// ===============================
// Q4 – Disable Button After Click
// ===============================
let submitBtn = document.getElementById("submitOnce");

if (submitBtn) {
  submitBtn.addEventListener("click", function () {
    submitBtn.disabled = true;
    submitBtn.innerText = "Submitted";
  });
}


// ===============================
// Q5 – Scroll Progress Indicator
// ===============================
let scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", function () {
  if (scrollProgress) {
    let scrollTop = document.documentElement.scrollTop;
    let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let percent = Math.round((scrollTop / scrollHeight) * 100);
    scrollProgress.innerText = "Scrolled: " + percent + "%";
  }
});


// ===============================
// Q6 – Email Validation
// ===============================
let emailInput = document.getElementById("emailInput");
let emailError = document.getElementById("emailError");
let emailBtn = document.getElementById("emailSubmit");

if (emailBtn && emailInput && emailError) {
  emailBtn.addEventListener("click", function () {
    if (!emailInput.value.includes("@")) {
      emailError.innerText = "Invalid Email!";
      emailError.style.color = "red";
    } else {
      emailError.innerText = "Valid Email!";
      emailError.style.color = "green";
    }
  });
}


// ===============================
// Q7 – Dark Mode Toggle
// ===============================
let darkModeBtn = document.getElementById("darkModeToggle");

if (darkModeBtn) {
  darkModeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
  });
}


// ===============================
// Q8 – Character Limit Warning
// ===============================
let textArea = document.getElementById("limitedTextarea");
let charRemaining = document.getElementById("charRemaining");
let maxLength = 100;

if (textArea && charRemaining) {
  textArea.addEventListener("input", function () {
    let remaining = maxLength - textArea.value.length;
    charRemaining.innerText = "Remaining: " + remaining;

    if (remaining < 10) {
      charRemaining.style.color = "red";
    } else {
      charRemaining.style.color = "black";
    }
  });
}


// ===============================
// Q9 – Show/Hide Password
// ===============================
let passwordInput = document.getElementById("passwordInput");
let showPassword = document.getElementById("showPassword");

if (passwordInput && showPassword) {
  showPassword.addEventListener("change", function () {
    passwordInput.type = showPassword.checked ? "text" : "password";
  });
}


// ===============================
// Q10 – Event Delegation
// ===============================
let parentDiv = document.getElementById("buttonContainer");

if (parentDiv) {

  // Create 5 buttons dynamically
  for (let i = 1; i <= 5; i++) {
    let btn = document.createElement("button");
    btn.innerText = "Button " + i;
    parentDiv.appendChild(btn);
  }

  // Single event listener on parent
  parentDiv.addEventListener("click", function (event) {
    if (event.target.tagName === "BUTTON") {
      alert(event.target.innerText + " clicked");
    }
  });
}