var sidenav = document.querySelector(".side-navbar");
sidenav.style.display="none";

function showNavbar()
{
   sidenav.style.left="0";

}
function closeNavbar()
{
    sidenav.style.left="-40%";
}
var button = document.getElementById("shop");
function next()
{
    window.location.href="collection.html";
}