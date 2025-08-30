const http = require("http");
const repo = require("./repository/studentsRepository");

const PORT = 4000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const { method, url } = req;

  if (url === "/students" && method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(repo.getAll()));
  }

  else if (url.startsWith("/students/") && method === "GET") {
    const id = parseInt(url.split("/")[2]);
    const student = repo.getById(id);

    if (student) {
      res.statusCode = 200;
      res.end(JSON.stringify(student));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
    }
  }

  else if (url === "/students" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        // Validación obligatoria
        if (!data.name || !data.email || !data.course || !data.phone) {
          res.statusCode = 400;
          return res.end(JSON.stringify({
            error: "Nombre, correo, carrera (course) y teléfono son obligatorios"
          }));
        }

        const newStudent = repo.create(data);
        res.statusCode = 201;
        res.end(JSON.stringify(newStudent));
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "Formato JSON inválido" }));
      }
    });
  }

  else if (url.startsWith("/students/") && method === "PUT") {
    const id = parseInt(url.split("/")[2]);
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        if (!data.name || !data.email || !data.course || !data.phone) {
          res.statusCode = 400;
          return res.end(JSON.stringify({
            error: "Nombre, correo, carrera (course) y teléfono son obligatorios"
          }));
        }

        const updated = repo.update(id, data);
        if (updated) {
          res.statusCode = 200;
          res.end(JSON.stringify(updated));
        } else {
          res.statusCode = 404;
          res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
        }
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "Formato JSON inválido" }));
      }
    });
  }

  else if (url.startsWith("/students/") && method === "DELETE") {
    const id = parseInt(url.split("/")[2]);
    const deleted = repo.remove(id);

    if (deleted) {
      res.statusCode = 200;
      res.end(JSON.stringify({ message: "Estudiante eliminado correctamente", estudiante: deleted }));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
    }
  }

  else if (url === "/ListByStatus" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const { status } = JSON.parse(body);
        if (!status) {
          res.statusCode = 400;
          return res.end(JSON.stringify({ error: "El campo 'status' es obligatorio" }));
        }
        const students = repo.getAll().filter(s => s.status === status);
        res.statusCode = 200;
        res.end(JSON.stringify(students));
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "Formato JSON inválido" }));
      }
    });
  }

  else if (url === "/ListByGrade" && method === "POST") {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => {
      try {
        const { minGpa } = JSON.parse(body);
        if (minGpa === undefined) {
          res.statusCode = 400;
          return res.end(JSON.stringify({ error: "El campo 'minGpa' es obligatorio" }));
        }
        const students = repo.getAll().filter(s => s.gpa >= minGpa);
        res.statusCode = 200;
        res.end(JSON.stringify(students));
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "Formato JSON inválido" }));
      }
    });
  }

  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Ruta no encontrada" }));
  }
});

server.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});