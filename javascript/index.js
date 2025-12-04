document.addEventListener("DOMContentLoaded", function() {
  const button = document.getElementById("show-more-btn");
  const hiddenItems = document.querySelector(".hidden-items");

  button.addEventListener("click", function() {
    if (hiddenItems.style.display === "grid") {
      hiddenItems.style.display = "none";
      button.textContent = "More";
    } else {
      hiddenItems.style.display = "grid";
      button.textContent = "Close";
    }
  });
});
