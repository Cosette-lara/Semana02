let students = [
  {
    id: 1,
    name: "Juan Pérez",
    grade: 20,
    age: 23,
    email: "juan.perez@ejemplo.com",
    phone: "987654321",
    enrollmentNumber: "2025001",
    course: "Diseño y Desarrollo de Software C24",
    year: 3,
    subjects: ["Algoritmos", "Bases de Datos", "Redes"],
    gpa: 3.8,
    status: "Activo",
    admissionDate: "2022-03-01"
  },
  {
    id: 2,
    name: "Ana López",
    grade: 17,
    age: 21,
    email: "ana.lopez@ejemplo.com",
    phone: "987111222",
    enrollmentNumber: "2025002",
    course: "Diseño y Desarrollo de Software C24",
    year: 2,
    subjects: ["Programación Web", "Sistemas Operativos"],
    gpa: 3.4,
    status: "Inactivo",
    admissionDate: "2023-04-12"
  },
  {
    id: 3,
    name: "Pedro Leoncio",
    grade: 17,
    age: 23,
    email: "pedro.leoncio@ejemplo.com",
    phone: "987333444",
    enrollmentNumber: "2025003",
    course: "Diseño y Desarrollo de Software C24",
    year: 2,
    subjects: ["Programación Web", "Sistemas Operativos"],
    gpa: 3.6,
    status: "Activo",
    admissionDate: "2023-05-01"
  }
];

function getAll() {
  return students;
}

function getById(id) {
  return students.find(s => s.id === id);
}

function create(student) {
  student.id = students.length + 1;
  students.push(student);
  return student;
}

function update(id, updateData) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updateData, id };
    return students[index];
  }
  return null;
}

function remove(id) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    return students.splice(index, 1)[0];
  }
  return null;
}

module.exports = { getAll, getById, create, update, remove };