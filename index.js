
const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());


let students = [];


const StudentData = async () => {
  try {
    const res = await fetch("https://dummyjson.com/users");
    const data = await res.json();
    students = data.users.map((user) => ({
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      age: user.age,
      gender: user.gender,
      phone: user.phone,
      username:user.username,
      password:user.password,
      birthDate:user.birthDate
    }));
    console.log("Student data initialized");
  } catch (error) {
    console.error("Error fetching initial data:", error);
  }
};

app.get("/students", (req, res) => {
    res.status(200).json(students);

});

app.post("/students", (req, res) => {
  const { firstName, lastName, email, age, gender,phone,username,password,birthDate } = req.body;

  if (!firstName || !lastName || !email) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    firstName,
    lastName,
    email,
    age: age || null,
    gender: gender || "Not specified",
    phone:phone,
    username:username,
    password:password,
    birthDate:birthDate
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});


app.get("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === parseInt(req.params.id));
  if (!student) {
    return res.status(404).json({ error: "Student not found" });
  }
  res.json(student);
});


app.get("/dashboard/stats", (req, res) => {
  const totalStudents = students.length;
 
  const genderCount = students.reduce(
    (acc, s) => {
      acc[s.gender] = (acc[s.gender] || 0) + 1;
      return acc;
    },
    {}
  );

  res.json({
    totalStudents,
    avgAge,
    genderCount,
  });
});



app.listen(PORT, async () => {
  await StudentData();
  console.log(`server running at http://localhost:${PORT}`);
});
