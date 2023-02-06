/* Loop through all dropdown buttons to toggle between hiding and showing its dropdown content - This allows the user to have multiple dropdowns without any conflict */
var dropdown = document.getElementsByClassName("dropdown-btn");
var i;

for (i = 0; i < dropdown.length; i++) {
  dropdown[i].addEventListener("click", function () {
    // console.log(this.children)
    // this.children[1].style.display = "block";
    // debugger
    this.classList.toggle("active");
    // var dropdownContent = this.nextElementSibling;
    var dropdownContent = this.children[1];
    if (dropdownContent.style.display === "block") {
      dropdownContent.style.display = "none";
    } else {
      dropdownContent.style.display = "block";
    }
  });
  // dropdown[i].addEventListener("mouseenter", ()=>{console.log(this.children)});
}
