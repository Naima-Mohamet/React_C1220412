function CartItem({
  item,
  increaseQty,
  decreaseQty,
  deleteItem,
}) {
  return (
    <div className="flex justify-between items-center">

      <div className="flex gap-4 items-center">
        <img
          src={item.image}
          alt={item.title}
          className="w-20 h-20 rounded-lg object-cover"
        />

        <div>
          <h3 className="font-bold text-lg">
            {item.title}
          </h3>

          <p className="text-green-600 font-semibold">
            ${item.price}
          </p>

          <p className="text-gray-500">
            Total: $
            {(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => decreaseQty(item.id)}
          className="bg-red-500 text-white w-8 h-8 rounded"
        >
          -
        </button>

        <span className="font-bold text-lg">
          {item.quantity}
        </span>

        <button
          onClick={() => increaseQty(item.id)}
          className="bg-green-500 text-white w-8 h-8 rounded"
        >
          +
        </button>

        <button
          onClick={() => deleteItem(item.id)}
          className="bg-slate-900 text-white px-3 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default CartItem;