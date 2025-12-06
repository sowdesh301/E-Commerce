var productContainer =document.getElementById("products");
var search = document.getElementById("search");
var productlist = productContainer.querySelectorAll("div");

search.addEventListener("keyup",function(){
    var enteredValue = event.target.value.toUpperCase();
    for(count=0; count < productlist.length; count++){
        var productname = productlist[count].querySelector("h3").textContent;
        if(productname.toUpperCase().indexOf(enteredValue)<0){
            productlist[count].style.display="none";
          }
          else{
            productlist[count].style.display="block";
          }
    }
})

var sidenav = document.querySelector(".side-navbar");


function showNavbar()
{
   sidenav.style.left="0";

}
function closeNavbar()
{
    sidenav.style.left="-50%";
}