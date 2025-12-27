import "../styles.css";
export default function ProductCard({ title, image, price }) {
  return (
    <>
      <div>
        <div className="product-card">
          <img src={image} />
          <div>{title}</div>
          <div>{price}</div>
        </div>
      </div>
    </>
  );
}
