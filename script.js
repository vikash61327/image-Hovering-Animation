//This is for only one image..........................................................................

// var container = document.querySelector("#elem1");
// var img = document.querySelector("#elem1 img");

// container.addEventListener("mousemove",function(dets){
//     img.style.left = dets.x+"px";
//     img.style.top = dets.y+"px";
// })

// container.addEventListener("mouseenter",function(dets){
//     img.style.opacity = 1;
// });

// container.addEventListener("mouseleave",function(dets){
//     img.style.opacity = 0;
// })

//This is for all images...............................


var main = document.querySelectorAll(".line1");

main.forEach(function(val) {

    //console.log(val.childNodes[1..]);  // where val is line1  .,., this is  childnode for under the every val child 

    val.addEventListener("mouseenter", function() {
        val.childNodes[3].style.opacity = 1;
       // console.log("Entered");
    });
    val.addEventListener("mouseleave", function() {
        val.childNodes[3].style.opacity = 0;
       // console.log("Leaved");
    }); 
    val.addEventListener("mousemove", function(dets) {
        val.childNodes[3].style.left = dets.x+"px";
    })
});