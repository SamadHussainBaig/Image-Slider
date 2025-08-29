const slideImg = document.querySelectorAll(".slides img");
const slide = document.querySelector(".slides");
const btnNext = document.querySelector(".next");
const btnPrev = document.querySelector(".prev");
let count= 0 ;



btnNext.addEventListener("click",()=>{
    count ++;
    if(count >=slideImg.length){
        count=0;
    }
    slideUpdate();
    console.log('next btn click')
})

btnPrev.addEventListener("click",()=>{
    count--;
    if(count < 0 ){
        count= slideImg.length -1
    }
    slideUpdate();
    console.log('perv btn click')
})
function slideUpdate(){
    slide.style.transform = `translateX(-${count *100}%)`
}

// function slideUpdate(){
//     slide.style.transform= `translateX(-${count*100}%)`;
// }