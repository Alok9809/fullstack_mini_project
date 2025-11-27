import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";

export default function App() {
  const [screen, setScreen] = useState("list");
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);

  return (
    <div className="app-container">
      <div className="mb-4">
        <nav className="navbar navbar-expand-lg navbar-light bg-white rounded p-3 card-hero">
          <div className="container-fluid px-3">
            <a className="navbar-brand fw-bold" href="/">Student Result App</a>
            <div className="d-none d-md-block">
              <span className="small-muted">Click "Load Students" to fetch from JSON Server</span>
            </div>
          </div>
        </nav>
      </div>

      {screen === "list" && (
        <StudentList
          students={students}
          setStudents={setStudents}
          setScreen={setScreen}
          setSelected={setSelected}
        />
      )}

      {screen === "form" && (
        <StudentForm selected={selected} setScreen={setScreen} />
      )}

      {screen === "details" && (
        <StudentDetails selected={selected} setScreen={setScreen} />
      )}
    </div>
  );
}
