export function loadContact() {
  const content = document.getElementById("content");
  const div = document.createElement("div");

  const title = document.createElement("h1");
  title.textContent = "Contact Us";

  const phone = document.createElement("p");
  phone.textContent = "Phone: (xxx) 555-1234";

  const email = document.createElement("p");
  email.textContent = "Email: mekongnoodle@example.com";

  div.appendChild(title);
  div.appendChild(phone);
  div.appendChild(email);
  content.appendChild(div);
}