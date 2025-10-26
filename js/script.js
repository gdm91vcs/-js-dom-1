const buttonElem = document.getElementById("btn")
const bodyColor = document.getElementById("body-color");
const imageElem = document.getElementById("imgid");
buttonElem.addEventListener("click", function() {
    if(buttonElem.innerHTML = "SPEGNI") {
        buttonElem.innerHTML = "ACCENDI";
        bodyColor.classList.toggle = ("white");
    } else {
        buttonElem.innerHTML = "SPEGNI";
        bodyColor.classList.toggle = ("black");
    }
})