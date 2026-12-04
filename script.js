function showWelcome() {
 let box = document.getElementById("welcomeBox");
  if(box.style.display === "block"){
   box.style.display = "none" ;
  } else { 
  box.innerHTML = "  أهلاً بك في صفحة بحث عن الذكاء الاصطناعي التوليدي كعامل مساعد للمطورين  ";
    box.style.display = "block";
  }
}
function changeColor() {
   const colors = [
     "lightblue",
     "#eefaff",
     "lightpink",
     "#fdf2f8",
     "lightgreen",
     ];
   const randomIndex = Math.floor (Math.random() * colors.length);
  document.body.style.backgroundColor = colors[randomIndex];
}