const key = document.querySelectorAll(".key");
function activeLink(){
    key.forEach((item)=> 
        item.classList.remove("active"));
        this.classList.add("active");
}

key.forEach((item)=>item.addEventListener('click', activeLink));
    