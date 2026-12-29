import Container from "@/components/Container";

function Product() {
  return (
    <Container>
      <div className="grid grid-cols-12 shadow-md mt-8 p-4">
        <div className="col-span-3 min-h-full">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI6XFWXoMJfMEBZy6KRzpbJ2kgu7f1rkA757FZp9idjQ&s=10"
            alt=""
          />
        </div>

        <div className="col-span-9 border-bs-indigo-400 mt-8 ml-8">
          <div>
            <h2 className="font-bold text-2xl">title</h2>
            <p className="text-gray-600">description</p>
            <h3>price</h3>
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
