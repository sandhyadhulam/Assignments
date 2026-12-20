const
students = [ {
id:1,
name:"Rahul Patil",
email:"rahul@gmail.com",
course:"MERN Stack",
marks:85,
city:"Pune",
isActive:true,
},
{
id:2,
name:"Priya Sharma",
email:"priya@gmail.com",
course:"Java",
marks:92,
city:"Mumbai",
isActive:true,
},
{
id:3,
name:"Amit Deshmukh",
email:"amit@gmail.com",
course:"Python",
marks:68,
city:"Pune",
isActive:false,
},
{
id:4,
name:"Sneha Joshi",
email:"sneha@gmail.com",
course:"MERN Stack",
marks:75,
city:
"Nashik",
isActive:true,
 },
{
id:5,
name:"Rohan Shinde",
email:"rohan@gmail.com",
course:"Java",
marks:55,
city:"Mumbai",
isActive:true,
 },
  {
id:6,
name:"Neha Pawar",
email:"neha@gmail.com",
course:"Python",
marks:88,
city:"Pune",
isActive:true,
 },
];



//Q.1 Display all student records

students.forEach((student) => {
    console.log(student);
});


//Q.2Display only the name, email and course of each student using the map() method.

students.map((student)=>{
    console.log(`Name: ${student.name}, Email: ${student.email}, Course: ${student.course}`);
});

//Q.3.Display all students enrolled in the MERN Stack course using the filter()method.

const mernStudents = students.filter((student)=> student.course=="MERN Stack");
console.log(mernStudents);

//Q.4.Display all students who have scored more than 75 marks using the filter() method.

const highScoringStudents = students.filter((student)=> student.marks > 75);
console.log(highScoringStudents);


//Q.5. Find the student whose ID is 3 using the find() method.

const student= students.find((student) => student.id ==3);
console.log(student);

//Q.6Sort students by their marks in descending order using the sort() method.
const sortedStudents = students.sort((a, b) => b.marks - a.marks);
console.log(sortedStudents);

//Q.7Display the names of all students in uppercase using the map() method.
const uppercaseNames = students.map((student) => student.name.toUpperCase());
console.log(uppercaseNames);