

// Show current time
function showTime(){
    const timeElement = document.getElementById("time");

    if(timeElement){
        const now = new Date();
        timeElement.innerHTML = "Current Time: " + now.toLocaleTimeString();
    }
}

// Button click function
function showMessage(){
    alert("Thank you for clicking the button!");
}

let index = 0;
showSlides();

function showSlides(){

let slides = document.getElementsByClassName("slide");

for(let i = 0; i < slides.length; i++){
slides[i].style.display = "none";
}

index++;

if(index > slides.length){
index = 1;
}

slides[index-1].style.display = "block";

setTimeout(showSlides, 3000);

}