let current = 1;
const totalSlides = 5;

function showSlide(n){

    if(n < 1 || n > totalSlides){
        return;
    }

    const slides = document.querySelectorAll(".slide");

    slides.forEach(slide=>{
        slide.style.display = "none";
    });

    const target = document.getElementById("slide" + n);

    if(target){
        target.style.display = "flex";
        current = n;
    }
}

function nextSlide(){
    showSlide(current + 1);
}

function prevSlide(){
    showSlide(current - 1);
}

/* Optional keyboard control */
document.addEventListener("keydown",(e)=>{
    if(e.key === "ArrowRight") nextSlide();
    if(e.key === "ArrowLeft") prevSlide();
});