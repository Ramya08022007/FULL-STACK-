function Child({ vehicle, brand, mileage }) {
  return (
    <div>
      <h2>Vehicle Details</h2>

      <h3>Vehicle: {vehicle}</h3>
      <h3>Brand: {brand}</h3>
      <h3>Mileage: {mileage}</h3>
      <hr />
    </div>
  );
}

export default Child;
