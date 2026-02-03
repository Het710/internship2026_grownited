const MapDemo10 = () => {
  const courses = [
    { id: 1, title: "React", duration: "3 Months", rating: 5, fees: 8000, img: "" },
    { id: 2, title: "Node", duration: "2 Months", rating: 3, fees: 5000, img: "https://via.placeholder.com/50" }
  ];

  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>ID</th><th>Title</th><th>Duration</th><th>Rating</th><th>Fees</th><th>Image</th>
        </tr>
      </thead>
      <tbody>
        {courses.map(c => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.title}</td>
            <td>{c.duration}</td>
            <td style={{ color: c.rating >= 4 ? "green" : "orange" }}>{c.rating}</td>
            <td style={{ fontWeight: c.fees > 6000 ? "bold" : "" }}>{c.fees}</td>
            <td>{c.img ? <img src={c.img} /> : "Image is missing"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MapDemo10;
