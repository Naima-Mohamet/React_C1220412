function FoodCard({ food, addToCart }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden 
    transform transition-all duration-300 ease-in-out hover:-translate-y-3 
    hover:scale-105 hover:shadow-2xl cursor-pointer">

      <div className="relative">
        <img
          src={food.image}
          alt={food.title}
          className="w-full h-60 object-cover"
        />

        {food.popular && (
          <span className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-1 rounded-full">
            POPULAR
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">
            {food.title}
          </h2>

          <span className="bg-green-100 text-green-600 px-4 py-2 rounded-xl font-bold">
            ${food.price}
          </span>
        </div>

        <p className="text-gray-500 mt-2">
          {food.description}
        </p>

        <div className="border-b border-gray-200 my-5"></div>

        <div className="flex justify-between items-center">
          <div className="flex gap-3">
            <span>⭐ {food.rating}</span>
            <span>{food.time}</span>
          </div>

          <button
            onClick={() => addToCart(food)}
            className="bg-slate-900 text-white px-5 py-2 rounded-xl hover:bg-slate-700 transition"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;