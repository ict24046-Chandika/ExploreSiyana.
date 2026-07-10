function openPage(id, title, desc, imgSrc, mapUrl, placeId) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDesc").innerText = desc;
  document.getElementById("modalImg").src = imgSrc;
  document.getElementById("modalMap").href = mapUrl;

  if (placeId) {
    document.getElementById("modalAccomodation").href =
      "accommodations.html#" + placeId;
  } else {
    document.getElementById("modalAccomodation").href = "accommodations.html";
  }

  document.getElementById("pageModal").style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closePage() {
  document.getElementById("pageModal").style.display = "none";
  document.body.style.overflow = "auto";
}

function validateForm(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const successMessage = document.getElementById("successMessage");

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMessage.style.display = "none";

  let isValid = true;

  // Name Validation
  if (name === "") {
    nameError.textContent = "Please enter your full name.";
    isValid = false;
  }

  const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  if (email === "") {
    emailError.textContent = "Please enter your email address.";
    isValid = false;
  } else if (!emailPattern.test(email)) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  // Message Validation
  if (message === "") {
    messageError.textContent = "Please enter your message.";
    isValid = false;
  }

  if (isValid) {
    successMessage.textContent =
      "Thank you! Your message has been sent successfully.";
    successMessage.style.display = "block";
    document.getElementById("contactForm").reset();
  }

  return isValid;
}

// Hamburger menu toggle
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("nav");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}
