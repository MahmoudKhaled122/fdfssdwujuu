// var mainHeading = document.querySelector(".main-sliders-container .main-sliders-heading-container #mainSlidersHeading");
// console.log(mainHeading);
// var mainDescription = document.querySelector(".main-sliders-container .main-sliders-heading-container #mainSlidersDescription");
// console.log(mainDescription);
// var userName = window.prompt("Please Enter The User Name Is : ");
// console.log(userName);
// if(!userName){
//     userName = "guest";
// };
// console.log(userName);
// function displayingMainSlidersDescription(){
//     mainHeading.classList.add("mb-4");
//     // mainDescription.classList.remove("d-none");
//     // mainDescription.classList.add("d-block");
//     mainDescription.classList.replace("d-none" , "d-block");
//     mainDescription.innerHTML = `hello everyOne! , and welcome \"${userName}\" into the responsive advanced sliders images , you can change between different images in the advanced sliders images...`;
// };
// // displayingMainSlidersDescription();
// mainHeading.addEventListener("click" , displayingMainSlidersDescription);
// var lightBoxSectionImagesContainer = document.querySelector(".main-sliders-container .light-box-section-images-container");
// console.log(lightBoxSectionImagesContainer);
// var listOfDifferentSectionImages = document.querySelectorAll(".main-sliders-container .main-sliders-section-images-container .main-slide-section-image-container .main-slide-section-img-container #sectionImage");
// console.log(listOfDifferentSectionImages);
// var lightBoxSectionImageContainer = document.querySelector(".main-sliders-container .light-box-section-images-container .light-box-section-image-container");
// console.log(lightBoxSectionImageContainer)
// for (var imgIndexNum=0 ; imgIndexNum < listOfDifferentSectionImages.length ; imgIndexNum++){
//     console.log(listOfDifferentSectionImages[imgIndexNum]);
//     listOfDifferentSectionImages[imgIndexNum].addEventListener("click" , function(event){
//         // lightBoxSectionImagesContainer.classList.remove("d-none");
//         // lightBoxSectionImagesContainer.classList.add("d-flex");
//         lightBoxSectionImagesContainer.classList.replace("d-none" , "d-flex");
//         // console.log(event)
//         // console.log(event.target)
//         // console.log(event.target.getAttribute("src"));
//         var slideImageSrc = event.target.getAttribute("src");
//         console.log(slideImageSrc);
//         lightBoxSectionImageContainer.style.backgroundImage = `url(${slideImageSrc})`;
//     });
// };
let sliderHeading = document.querySelector(".main-responsive-natural-slider-container .main-responsive-slider-heading-container div #mainSliderHeading");
// console.log(sliderHeading);
let sliderDescription = document.querySelector(".main-responsive-natural-slider-container .main-responsive-slider-heading-container div #mainSliderDescription");
// console.log(sliderDescription);
let userName = window.prompt("Please Enter The Name Of The User Is : ");
// console.log(userName);
if(!userName){
    userName = "guest";
    // console.log(userName);
};
// console.log(userName);
let sliderDescriptionBtn = document.querySelector(".main-responsive-natural-slider-container .main-responsive-slider-heading-container div .main-responsive-slider-buttons-container #getDescriptionButton");
// console.log(sliderDescriptionBtn);
let naturalSliderImagesBtn = document.querySelector(".main-responsive-natural-slider-container .main-responsive-slider-heading-container div .main-responsive-slider-buttons-container #getSliderImagesButton");
// console.log(naturalSliderImagesBtn);
async function displayingMainSliderDescription(){
    await new Promise(resolve => setTimeout(resolve , 500));
    // sliderDescription.classList.replace("d-none" , "d-block");
    sliderDescription.classList.remove("d-none");
    sliderDescription.classList.add("d-block")
    sliderDescription.innerHTML = `hello everyOne! , and welcome \"${userName}\" to the responsive advanced natural slider images , you can change between different natural images in the responsive advanced slider of the different natural images...`;
    // sliderDescriptionBtn.classList.replace("d-block" , "d-none");    
    sliderDescriptionBtn.classList.remove("d-block");
    sliderDescriptionBtn.classList.add("d-none");
    naturalSliderImagesBtn.classList.add("mx-auto");
};
sliderDescriptionBtn.addEventListener("click" , displayingMainSliderDescription);
