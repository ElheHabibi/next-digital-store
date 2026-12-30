import Container from "@/components/Container";
import { IProductItem } from "@/components/ProductItem";


interface IProductPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{}>;
}
async function Product({ params }: IProductPageProps) {
  const {id} = await params;

  const results = await fetch(`http://localhost:3001/products/${id}`);
  const data = await results.json() as IProductItem;

  return (
    <Container>
      <div className="grid grid-cols-12 shadow-md mt-8 p-4">
        <div className="col-span-3 min-h-full">
          <img
            src={data.image}
            alt={data.title}
          />
        </div>

        <div className="col-span-9 border-bs-indigo-400 mt-8 ml-8">
          <div>
            <h2 className="font-bold text-2xl">{data.title}</h2>
            <p className="text-gray-600">{data.description}</p>
            <h3>{data.price}</h3>
          </div>

          <div className="flex gap-4">
            <button>+</button>
            <p>3</p>
            <button>-</button>
          </div>
        </div>
      </div>
    </Container>
  );
}

export default Product;
