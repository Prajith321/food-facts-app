function FoodCard({ product }) {
  return (
    <div className="card">
      <img
        src={
          product.image_front_thumb_url ||
          "https://via.placeholder.com/150"
        }
        alt={product.product_name}
      />

      <h3>{product.product_name || "No Name"}</h3>
      <p><strong>Brand:</strong> {product.brands || "Unknown"}</p>

      <p>Calories: {product.nutriments?.energy_kcal || "N/A"}</p>
      <p>Fat: {product.nutriments?.fat || "N/A"}</p>
      <p>Sugar: {product.nutriments?.sugars || "N/A"}</p>
    </div>
  );
}

export default FoodCard;
