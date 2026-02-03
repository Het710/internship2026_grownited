const MapDemo8 = () => {
  const products = [
    { id: 1, name: "Laptop", price: 60000, stock: true, brand: "HP", img: "" },
    { id: 2, name: "Phone", price: 20000, stock: false, brand: "Samsung", img: "https://via.placeholder.com/50" }
  ];

  return (
    <table className="table table-striped">
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Brand</th><th>Price</th><th>Stock</th><th>Image</th>
        </tr>
      </thead>
      <tbody>
        {products.map(p => (
          <tr key={p.id}>
            <td>{p.id}</td>
            <td>{p.name}</td>
            <td>{p.brand}</td>
            <td style={{ color: p.price > 30000 ? "red" : "green" }}>{p.price}</td>
            <td style={{ backgroundColor: p.stock ? "lightgreen" : "orange" }}>
              {p.stock ? "Available" : "Out"}
            </td>
            <td>{p.img ? <img src={p.img} /> : "Image is missing"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MapDemo8;
