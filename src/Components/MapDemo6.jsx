import React from "react";

const MapDemo6 = () => {
  const students = [
    { id: 1, name: "Amit", marks: 76, city: "Baroda", gender: "male", img: "https://via.placeholder.com/50" },
    { id: 2, name: "Samira", marks: 88, city: "Surat", gender: "female", img: "" },
    { id: 3, name: "Raj", marks: 45, city: "Ahmedabad", gender: "male", img: "https://via.placeholder.com/50" }
  ];

  return (
    <table className="table table-dark">
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Gender</th><th>Marks</th><th>City</th><th>Image</th>
        </tr>
      </thead>
      <tbody>
        {students.map(s => (
          <tr key={s.id} style={{ backgroundColor: s.marks < 50 ? "red" : "" }}>
            <td>{s.id}</td>
            <td>{s.name}</td>
            <td style={{ color: s.gender === "female" ? "pink" : "yellow" }}>{s.gender}</td>
            <td style={{ color: s.marks > 80 ? "lime" : "" }}>{s.marks}</td>
            <td>{s.city}</td>
            <td>
              {s.img ? <img src={s.img} alt="" /> : <span>Image is missing</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MapDemo6;
