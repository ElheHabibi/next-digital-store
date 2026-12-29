import ProductItem from "@/components/ProductItem";
import Link from "next/link";

function Store() {
  const data = [
    {
      id: "1",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI6XFWXoMJfMEBZy6KRzpbJ2kgu7f1rkA757FZp9idjQ&s=10",
      title: "product1",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit tempora nesciunt sit cupiditate nisi, amet excepturi, vitae et veniam delectus eveniet nihil possimus recusandae! Exercitationem delectus natus nostrum incidunt repellendus?",
      price: 20,
    },
    {
      id: "2",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI6XFWXoMJfMEBZy6KRzpbJ2kgu7f1rkA757FZp9idjQ&s=10",
      title: "product1",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit tempora nesciunt sit cupiditate nisi, amet excepturi, vitae et veniam delectus eveniet nihil possimus recusandae! Exercitationem delectus natus nostrum incidunt repellendus?",
      price: 20,
    },
    {
      id: "3",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI6XFWXoMJfMEBZy6KRzpbJ2kgu7f1rkA757FZp9idjQ&s=10",
      title: "product1",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit tempora nesciunt sit cupiditate nisi, amet excepturi, vitae et veniam delectus eveniet nihil possimus recusandae! Exercitationem delectus natus nostrum incidunt repellendus?",
      price: 20,
    },
    {
      id: "4",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI6XFWXoMJfMEBZy6KRzpbJ2kgu7f1rkA757FZp9idjQ&s=10",
      title: "product1",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit tempora nesciunt sit cupiditate nisi, amet excepturi, vitae et veniam delectus eveniet nihil possimus recusandae! Exercitationem delectus natus nostrum incidunt repellendus?",
      price: 20,
    },
    {
      id: "5",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI6XFWXoMJfMEBZy6KRzpbJ2kgu7f1rkA757FZp9idjQ&s=10",
      title: "product1",
      description:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit tempora nesciunt sit cupiditate nisi, amet excepturi, vitae et veniam delectus eveniet nihil possimus recusandae! Exercitationem delectus natus nostrum incidunt repellendus?",
      price: 20,
    },
  ];
  return (
    <div>
      <h1>store</h1>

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
