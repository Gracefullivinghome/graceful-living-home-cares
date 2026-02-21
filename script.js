function toggleMenu(){
  const menu = document.getElementById("mobileMenu");
  menu.classList.toggle("show");
}

document.getElementById("year").textContent = new Date().getFullYear();

function handleSubmit(e){
  e.preventDefault();

  // Starter: This doesn't send anywhere yet (no server).
  // It just shows a message so your site feels complete.
  const msg = document.getElementById("formMsg");
  msg.textContent = "Thanks! Your message is ready to send — we’ll connect this form to your email next.";

  e.target.reset();
  return false;
}