import UserLayout from "../../layouts/UserLayout";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";

export default function Shop() {
  return (
    <UserLayout>
      <h1 className="text-3xl font-bold mb-8">Shop Shoes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </UserLayout>
  );
}
