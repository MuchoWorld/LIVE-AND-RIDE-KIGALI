function explore(section) {
  if (section === "houses") {
    window.location.href = "../houses/index.html"; // existing link
  } else if (section === "cars") {
    window.location.href = "../cars/index.html"; // link to your cars page
  }
}




// Modal logic
document.addEventListener("DOMContentLoaded", () => {
  const accountBtn = document.getElementById("account-btn");
  const favoritesBtn = document.getElementById("favorites-btn");
  const accountModal = document.getElementById("account-modal");
  const favoritesModal = document.getElementById("favorites-modal");
  const closes = document.querySelectorAll(".close");

  accountBtn.onclick = () => accountModal.style.display = "block";
  favoritesBtn.onclick = () => favoritesModal.style.display = "block";

  closes.forEach(close => {
    close.onclick = () => {
      accountModal.style.display = "none";
      favoritesModal.style.display = "none";
    };
  });

  window.onclick = (e) => {
    if (e.target === accountModal) accountModal.style.display = "none";
    if (e.target === favoritesModal) favoritesModal.style.display = "none";
  };
});
