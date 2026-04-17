import FoodCard from "./FoodCard";

function FoodList({ products }) {
  return (
    <div className="list">
      {products.map((item, index) => (
        <FoodCard key={item.id || index} product={item} />
      ))}
    </div>
  );
}

export default FoodList;
