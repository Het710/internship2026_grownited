const MapDemo9 = () => {
  const users = [
    { id: 1, name: "Kiran", age: 22, role: "Admin", city: "Surat", img: "" },
    { id: 2, name: "Pooja", age: 17, role: "User", city: "Rajkot", img: "https://via.placeholder.com/50" }
  ];

  return (
    <table className="table table-dark">
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Age</th><th>Role</th><th>City</th><th>Image</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.name}</td>
            <td style={{ color: u.age < 18 ? "red" : "white" }}>{u.age}</td>
            <td style={{ fontWeight: u.role === "Admin" ? "bold" : "" }}>{u.role}</td>
            <td>{u.city}</td>
            <td>{u.img ? <img src={u.img} /> : "Image is missing"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MapDemo9;
