const toggleTheme = document.querySelector('#themeToggle');

if(localStorage.theme === "dark"){
     toggleTheme.textContent = "☀️";
}
toggleTheme.addEventListener("click",(e)=>{
    e.preventDefault();
    document.documentElement.classList.toggle("dark");
    if(document.documentElement.classList.contains("dark")) {
        localStorage.theme = "dark";
        toggleTheme.textContent = "☀️";
    }else{
        toggleTheme.textContent = "🌙";
        localStorage.theme = "light";
    }
})