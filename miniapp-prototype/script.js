const buttons = document.querySelectorAll("[data-screen]");
const screens = document.querySelectorAll(".screen");
const sideTabs = document.querySelectorAll(".page-tabs button");
const tabbarTabs = document.querySelectorAll(".tabbar button");

function showScreen(id) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === id);
  });

  [...sideTabs, ...tabbarTabs].forEach((button) => {
    button.classList.toggle("active", button.dataset.screen === id);
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => showScreen(button.dataset.screen));
});
