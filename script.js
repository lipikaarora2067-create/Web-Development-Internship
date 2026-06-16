function toggleMenu() {
  const nav = document.getElementById("nav");
  if (nav.style.display === "block") {
    nav.style.display = "none";
  } else {
    nav.style.display = "block";
  }
}

function donateAlert() {
  alert("Thank you for your generous donation!");
  return false;
}