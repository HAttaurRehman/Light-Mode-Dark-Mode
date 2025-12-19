function btn() {
  var slidebtn = document.getElementById("input");

  if (slidebtn.checked) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
}