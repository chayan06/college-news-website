function filterNotices(cat) {
  var list = document.getElementsByClassName("notice");
  for (var i = 0; i < list.length; i++) {
    if (cat == "All" || list[i].dataset.cat == cat) {
      list[i].style.display = "block";
    } else {
      list[i].style.display = "none";
    }
  }
}

function checkForm() {
  var email = document.getElementById("email").value.trim();
  var q = document.getElementById("q").value.trim();
  var msg = document.getElementById("msg");

  if (email == "" || q == "") {
    msg.style.color = "#b42318";
    msg.innerText = "Please fill in both email and question.";
    return false;
  }

  if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    msg.style.color = "#b42318";
    msg.innerText = "Please enter a valid email address.";
    return false;
  }

  msg.style.color = "#1a7f37";
  msg.innerText = "Your question has been submitted successfully!";
  document.getElementById("form").reset();
  return false;
}