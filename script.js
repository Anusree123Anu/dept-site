// var adm = document.getElementsByClassName(btm-collection-admission);
// adm.addEventListener("click", function(){
//     adm.window.location.href("academics.html");
// })


var adm = document.querySelector(".btn-collection.btn-collection-admission");

adm.addEventListener("click", function () {
    window.location.href = "Admission.html";
});

var place = document.querySelector(".btn-collection.btn-collection-placement");

place.addEventListener("click", function () {
    window.location.href = "placement.html";
});

var alumn = document.querySelector(".btn-collection.btn-collection-alumini");

alumn.addEventListener("click", function () {
    window.location.href = "alumini.html";
});



// let backToTopBtn = document.getElementById("back-to-top");

// window.onscroll = function() {
//     scrollFunction();
// };
// function scrollFunction() {
//     if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
//         backToTopBtn.style.display = "block";
//     } else {
//         backToTopBtn.style.display = "none";
//     }
// }

// window.onscroll = function() {
//   const button = document.getElementById("back-to-top");
//   if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
//     button.style.display = "block";
//   } else {
//     button.style.display = "none";
//   }
// };

// Get the button
var mybutton = document.getElementById("back-to-top");

// When the user scrolls down 200px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
mybutton.onclick = function() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

