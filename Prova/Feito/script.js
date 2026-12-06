// "database" of films - just a plain array of objects
var films = [
  { name: "The Matrix", year: 1999, score: 8.7 },
  { name: "Inception", year: 2010, score: 8.8 },
  { name: "Titanic", year: 1997, score: 7.9 }
];

function login() {
  var user = document.getElementById("username").value;
  var pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("filmBox").style.display = "block";
    showFilms();
  } else {
    document.getElementById("errorText").innerText = "Wrong username or password";
  }
}

function showFilms() {
  var rowsHtml = "";
  for (var i = 0; i < films.length; i++) {
    var f = films[i];
    rowsHtml += "<tr><td>" + f.name + "</td><td>" + f.year + "</td><td>" + f.score + "</td></tr>";
  }
  document.getElementById("filmRows").innerHTML = rowsHtml;
}
