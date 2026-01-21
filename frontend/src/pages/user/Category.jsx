import { useParams } from "react-router-dom";
import UserLayout from "../../layouts/UserLayout";

export default function Category() {
  const { category } = useParams();

  return (
    <UserLayout>
      <h1 className="text-3xl font-bold capitalize">
        {category} Shoes
      </h1>

      <p className="mt-4 text-gray-400">
        Showing products for <span className="font-semibold">{category}</span>
      </p>
    </UserLayout>
  );
}
