import ProductItem, { IProductItem } from "@/components/ProductItem";
import Link from "next/link";

async function Store() {
  const result = await fetch("http://localhost:3001/products");
  const data = (await result.json()) as IProductItem[];

  return (
    <div>
      <p>Welcome to our store! Browse our products below.</p>

      <div className="grid grid-cols-4 gap-4 py-4">
        {data.map((item) => (
          <Link key={item.id} href={`/store/${item.id}`}>
            <ProductItem {...item} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Store;
