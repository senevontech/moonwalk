export default function ProductCard({ product }) {
  return (
    <div className="bg-secondary rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition">
      <img
        src={product.image}
        alt={product.name}
        className="h-56 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-muted text-sm mt-1">{product.category}</p>

        <div className="flex justify-between items-center mt-4">
          <span className="font-bold">₹ {product.price}</span>
          <button className="bg-accent text-primary px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
