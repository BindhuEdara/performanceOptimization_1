import { useState, useMemo, useCallback } from "react";
import ProductList from "./ProductList";

const productsData = [
  { id: 1, name: "Laptop", price: 20000 },
  { id: 2, name: "Mobile", price: 10000 },
  { id: 3, name: "Headphones", price: 3000 }
];

export default function Products() {
  const [counter, setCounter] = useState(0);

  const totalPrice = useMemo(() => {
    console.log("Calculating total price...")
    return productsData.reduce((sum, p) => sum + p.price, 0);
  }, []);

  const handleProductSelect = useCallback((product) => {
    console.log("Selected",product.name);
  }, []);

  return (
    <div>
      <h2>Total Price: ₹{totalPrice}</h2>

      <button onClick={() => setCounter(counter + 1)}>
        Counter: {counter}
      </button>

      <hr />

      <ProductList
        products={productsData}
        onProductSelect={handleProductSelect}
      />
    </div>
  );
}
