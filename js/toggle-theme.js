const toggleTheme = document.querySelector('#themeToggle');

if(localStorage.theme === "dark"){
     toggleTheme.textContent = "☀️";
     console.log("im batman");
}
toggleTheme.addEventListener("click",()=>{
    document.documentElement.classList.toggle("dark");
    if(document.documentElement.classList.contains("dark")) {
        localStorage.theme = "dark";
        toggleTheme.textContent = "☀️";
    }else{
        toggleTheme.textContent = "🌙";
        localStorage.theme = "light";
    }
})