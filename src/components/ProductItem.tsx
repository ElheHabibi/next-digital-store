export interface IProductItem {
      id:string;
      image:string;
      title:string;
      description:string
      price: number
}

function ProductItem({title, price, image, description}: IProductItem) {
  return (
    <div className="p-4 shadow-md">
      <img
        src={image}
        alt=""
      />

      <div>
        <h2>{title}</h2>
        <h3>{price}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default ProductItem;
