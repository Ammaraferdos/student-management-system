function addStudent() {
  var name = document.getElementById("name").value;
  var roll = document.getElementById("roll").value;
  var course = document.getElementById("course").value;

  if (name === "" || roll === "" || course === "") {
    alert("Please fill all fields");
    return;
  }

  var table = document.getElementById("studentTable");
  var row = table.insertRow();

  row.insertCell(0).innerHTML = name;
  row.insertCell(1).innerHTML = roll;
  row.insertCell(2).innerHTML = course;

  document.getElementById("name").value = "";
  document.getElementById("roll").value = "";
  document.getElementById("course").value = "";
}