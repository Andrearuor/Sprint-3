
export default function darkMode() { 
    const darkModeBtn = document.getElementById('dark-mode');
    const pageContainer = document.body;
    const iconSol = document.querySelector('.icon-sol');
    const iconLuna = document.querySelector('.icon-luna');

    if (!darkModeBtn || !pageContainer)  return;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      pageContainer.classList.add('dark-mode');
    } else if (savedTheme === 'light') {
      pageContainer.classList.remove('dark-mode');
    }

    const syncIcons = (isDark) => {
    if (iconSol && iconLuna) {
      iconSol.style.display = isDark ? "inline" : "none";
      iconLuna.style.display = isDark ? "none" : "inline";
    }
  };

  syncIcons(pageContainer.classList.contains("dark-mode"));

  darkModeBtn.addEventListener("click", () => {
    pageContainer.classList.toggle("dark-mode");
    const isDark = pageContainer.classList.contains("dark-mode");
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    syncIcons(isDark);
  });
 }