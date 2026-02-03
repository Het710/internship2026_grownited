const MapDemo7 = () => {
  const employees = [
    { id: 1, name: "Neha", salary: 45000, dept: "HR", exp: 2, img: "" },
    { id: 2, name: "Ravi", salary: 90000, dept: "IT", exp: 6, img: "https://via.placeholder.com/50" }
  ];

  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Dept</th><th>Salary</th><th>Experience</th><th>Image</th>
        </tr>
      </thead>
      <tbody>
        {employees.map(e => (
          <tr key={e.id}>
            <td>{e.id}</td>
            <td>{e.name}</td>
            <td style={{ backgroundColor: e.dept === "IT" ? "lightblue" : "" }}>{e.dept}</td>
            <td style={{ color: e.salary > 50000 ? "green" : "red" }}>{e.salary}</td>
            <td style={{ fontWeight: e.exp > 5 ? "bold" : "normal" }}>{e.exp}</td>
            <td>{e.img ? <img src={e.img} /> : "Image is missing"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MapDemo7;
