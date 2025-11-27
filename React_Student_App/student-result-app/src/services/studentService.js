const API_URL = "http://localhost:3001/students";

export const getStudents = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch students");
  return res.json();
};

export const addStudent = async (data) => {q
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to add student");
  return res.json();
};

export const updateStudent = async (id, data) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update student");
  return res.json();
};

export const deleteStudent = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete student");
  return true;
};

export const getStudentById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to get student");
  return res.json();
};