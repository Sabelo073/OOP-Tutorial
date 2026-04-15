const student={
name:"Sabelo",
age:22,
course:"Business Information Technology",
subjects:["DSW", "BAY"]
};
function showStudents(){
    console.log("Name:"+ student.name);
    console.log("Age:"+ student.age);
    console.log("Course:"+ student.course);
    console.log("Subjects:"+ student.subjects.join(","));
    console.log("");
};

function addSubject(subject){
    student.subjects.push(subject)
    console.log(subject +" " + "added")

}

function checkAge(){
    if(student.age <18){
        console.log("Too Young")
    }else{
        console.log("Adult")
    }
}





checkAge();
addSubject("CMN");
showStudents();


