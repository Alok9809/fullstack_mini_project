import React, { useState } from "react";
import { getStudents, deleteStudent } from "../services/studentService";

export default function StudentList({ students, setStudents, setScreen, setSelected }) {
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState(null); // 'name' | 'marks' | null
  const [page, setPage] = useState(1);
  const perPage = 5;
  const [deleteTarget, setDeleteTarget] = useState(null); // student object for modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(data);
      setPage(1);
    } catch (err) {
      alert("Error loading students: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const askDelete = (student) => {
    setDeleteTarget(student);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteStudent(deleteTarget.id);
      setShowDeleteModal(false);
      setDeleteTarget(null);
      alert("Student deleted. Click 'Load Students' to refresh the list.");
      // per assignment: we do NOT auto-refresh; user must click Load Students
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  // Filtering (search name/section/grade)
  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.section.toLowerCase().includes(search.toLowerCase()) ||
    (s.grade + "").toLowerCase().includes(search.toLowerCase())
  );

  // Sorting
  let sorted = [...filtered];
  if (sortKey === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
  if (sortKey === "marks") sorted.sort((a, b) => b.marks - a.marks);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="card card-hero p-4">
      <div className="d-flex align-items-start mb-3 gap-3">
        <div>
          <h4 className="mb-1">Students</h4>
          <div className="small text-muted">Manage student results — Add, Edit, Delete & View</div>
        </div>

        <div className="ms-auto d-flex gap-2">
          <button className="btn btn-primary" onClick={load}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Loading...
              </>
            ) : (
              <>Load Students</>
            )}
          </button>

          <button className="btn btn-success" onClick={() => { setSelected(null); setScreen("form"); }}>
            Add Student
          </button>
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-6 mb-2">
          <input
            className="form-control"
            placeholder="Search by name, section or grade"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-6 text-md-end">
          <div className="btn-group" role="group" aria-label="Sort">
            <button className="btn btn-outline-secondary" onClick={() => { setSortKey("name"); setPage(1); }}>
              Sort by Name
            </button>
            <button className="btn btn-outline-secondary" onClick={() => { setSortKey("marks"); setPage(1); }}>
              Sort by Marks
            </button>
            <button className="btn btn-outline-secondary" onClick={() => { setSortKey(null); setPage(1); }}>
              Clear Sort
            </button>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-hover table-striped align-middle">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  {students.length === 0 ? (
                    <div>
                      <div className="text-muted">No data. Click <strong>Load Students</strong> to fetch from JSON Server.</div>
                    </div>
                  ) : (
                    <div className="text-muted">No matching students.</div>
                  )}
                </td>
              </tr>
            ) : (
              paginated.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.section}</td>
                  <td>{s.marks}</td>
                  <td>{s.grade}</td>
                  <td className="text-end table-actions">
                    <div className="btn-group">
                      <button className="btn btn-sm btn-outline-secondary" onClick={() => { setSelected(s); setScreen("details"); }}>
                        View
                      </button>
                      <button className="btn btn-sm btn-warning" onClick={() => { setSelected(s); setScreen("form"); }}>
                        Edit
                      </button>
                      <button className="btn btn-sm btn-danger" onClick={() => askDelete(s)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-between align-items-center mt-3">
        <div className="small text-muted">
          Page {page} of {totalPages} · {sorted.length} result(s)
        </div>

        <div>
          <div className="btn-group">
            <button className="btn btn-outline-primary btn-sm" disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))}>
              Prev
            </button>
            <button className="btn btn-outline-primary btn-sm" disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))}>
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal (simple) */}
      {showDeleteModal && deleteTarget && (
  <div
    className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
    style={{ background: "rgba(0,0,0,0.5)", zIndex: 1050 }}
  >
    <div className="bg-white p-4 rounded shadow" style={{ width: "350px" }}>
      <h5 className="mb-3">Confirm Delete</h5>
      <p>
        Do you want to delete <strong>{deleteTarget.name}</strong>?<br />
        <span className="text-muted">Click Load Students after deletion.</span>
      </p>

      <div className="d-flex justify-content-end gap-2 mt-3">
        <button
          className="btn btn-secondary"
          onClick={() => {
            setShowDeleteModal(false);
            setDeleteTarget(null);
          }}
        >
          Cancel
        </button>

        <button className="btn btn-danger" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}
