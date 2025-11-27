import React from "react";

export default function StudentDetails({ selected, setScreen }) {
  if (!selected) {
    return (
      <div className="card p-4 card-hero">
        <div className="text-muted">No student selected.</div>
        <div className="mt-3">
          <button className="btn btn-outline-primary" onClick={() => setScreen("list")}>Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="card card-hero p-4">
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <h5 className="mb-1">{selected.name}</h5>
          <div className="small text-muted">Section {selected.section} • Grade {selected.grade}</div>
        </div>
        <div className="text-end">
          <div className="display-6">{selected.marks}</div>
          <div className="small text-muted">Marks</div>
        </div>
      </div>

      <hr />

      <div className="row">
        <div className="col-md-6">
          <div className="mb-2"><strong>Name</strong></div>
          <div className="mb-3">{selected.name}</div>

          <div className="mb-2"><strong>Section</strong></div>
          <div className="mb-3">{selected.section}</div>
        </div>

        <div className="col-md-6">
          <div className="mb-2"><strong>Grade</strong></div>
          <div className="mb-3">{selected.grade}</div>

          <div className="mb-2"><strong>Marks</strong></div>
          <div className="mb-3">{selected.marks}</div>
        </div>
      </div>

      <div className="mt-3">
        <button className="btn btn-outline-primary me-2" onClick={() => setScreen("list")}>Back</button>
        <button className="btn btn-warning" onClick={() => { setScreen("form"); }}>Edit</button>
      </div>
    </div>
  );
}
