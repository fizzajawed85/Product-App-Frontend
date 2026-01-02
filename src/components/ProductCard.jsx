const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:-translate-y-1 transition-transform">
      <img
        src={product.image} // backend image
        alt={product.name}
        className="w-full h-60" // no object-cover
      />

      <div className="p-4">
        <h3 className="font-orbitron text-lg">{product.name}</h3>
        <hr className="my-2" />

        <p className="font-poppins text-gray-600 text-sm">
          High-quality product for your needs
        </p>

        <div className="flex justify-between items-center mt-4">
          <span className="font-bold text-lg">${product.price}</span>

          <div className="flex gap-3 text-sky-700 text-xl ">
            <i className="fa-solid fa-cart-plus cursor-pointer hover:text-green-800 transition-colors"></i>
            <i className="fa-solid fa-heart cursor-pointer hover:text-pink-700 transition-colors"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
