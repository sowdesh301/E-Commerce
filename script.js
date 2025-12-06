var sidenav = document.querySelector(".side-navbar");


function showNavbar()
{
   sidenav.style.left="0";

}
function closeNavbar()
{
    sidenav.style.left="-50%";
}
var shop = document.getElementById("shop");
function next()
{
    window.location.href="collection.html";
}