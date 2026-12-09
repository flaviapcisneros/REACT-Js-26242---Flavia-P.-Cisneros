import "./Item.css";

export const Item = ({ name, price, description, image, children, className ="" }) => {
  return (
    <article className={`card ${className}`}>
      <img src={image} />
      <div className="card-info">
        <h3>{name}</h3>
        <p>{description}</p>
        <p>${price}</p>

        {children}
      </div>
    </article>
  );
};
