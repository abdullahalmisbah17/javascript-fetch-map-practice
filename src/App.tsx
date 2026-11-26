import process from "process";

export default function App() {
  return <div>abdullah al misbah</div>;
}

const products = [
  { id: 1, title: "shirt", price: 500 },
  { id: 2, title: "pant", price: 800 },
  { id: 3, title: "shoes", price: 1200 },
  { id: 4, title: "watch", price: 1500 },
];

// const productName = products.map((product) => {
//   return product.title;
// })

const updatedProductsPrice = products.map((product) => {
  return {
    ...product,
    price: product.price + product.price * 0.1,
  };
});
console.log(updatedProductsPrice);
