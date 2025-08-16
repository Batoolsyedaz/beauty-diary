import React from "react";

const products = [
  { name: "Matte Lipstick", image: "https://www.focallurepk.com/cdn/shop/products/7.jpg?v=1685787780", description: "Long-lasting smooth lipstick." },
  { name: "Liquid Foundation", image: "https://beautyglazedpk.com/cdn/shop/files/C3B7B3FD-023A-499A-A306-A970CD933996.jpg?v=1738794401", description: "Flawless coverage for all skin types." },
  { name: "Waterproof Eyeliner", image: "https://pierrecardin.pk/cdn/shop/files/precise_waterproof_eyeliner_2.jpg?v=1751374694", description: "Sharp & precise eyeliner." },
  { name: "Face Serum", image: "https://www.eshaistic.pk/wp-content/uploads/2022/08/Glamorous-Face-24K-Gold-Face-Serum-30ml-1.jpg", description: "Hydrating serum for glowing skin." },
  { 
  name: "Volumizing Mascara", 
  image: "https://img.kwcdn.com/product/fancy/9a5aaad7-9cfc-4646-9c72-23b7c94050ba.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp", 
  description: "Intense volume and long-lasting curl." 
},
{ 
  name: "Nourishing Night Cream", 
  image: "https://www.natio.com.au/cdn/shop/products/natio-nourishing-night-cream-4_mpno_720x.jpg?v=1748903234", 
  description: "Deep hydration and skin repair while you sleep." 
}
];

const Products = () => {
  return (
    <div>
      <h1>Beauty Products</h1>
      <div className="product-grid">
        {products.map((p, idx) => (
          <div className="card" key={idx}>
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
