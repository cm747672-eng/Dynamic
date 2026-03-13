
let student = [
{name : "rahul",marks: 85},
{name : "amit",marks: 90}
];


function displayStudent(){

let list = document.getElementById("studentList");
list.innerHTML = "";
students.forEach(function(student){
let li = document.createElement("li");
li.textContent = student.name +" - "+student.marks+"Marks";
list.appendChlid(li);
});
}


function addStudent(){
let newStudent = {name : "New Student",marks :75};
students.push(newStudent);
displayStudents();
}
displayStudent(); 



 