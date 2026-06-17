import { useState } from "react";
import foods from "./components/FoodData";
import FoodCard from "./components/FoodCard";
import CartItem from "./components/CartItem";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (food) => {
    const exist = cart.find(
      (item) => item.id === food.id
    );

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === food.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...food,
          quantity: 1,
        },
      ]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      )
    );
  };

  const deleteItem = (id) => {
    setCart(
      cart.filter((item) => item.id !== id)
    );
  };

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const checkout = () => {
    alert(
      `Order Successful\nTotal: $${totalPrice.toFixed(
        2
      )}`
    );

    setCart([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="text-center mb-12">
        <p className="uppercase text-orange-500 font-bold tracking-widest">
          Fast Delivery
        </p>

        <h1 className="text-5xl font-bold mt-3">
          Order your favourite meals
        </h1>

        <p className="text-gray-500 mt-4">
          Choose from burgers, pizza and bowls.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
            addToCart={addToCart}
          />
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-6">

          <h2 className="text-3xl font-bold text-center mb-6">
            Cart ({cart.length})
          </h2>

          {cart.length === 0 ? (
            <p className="text-center text-gray-500">
              Cart is Empty
            </p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div
                  key={item.id}
                  className={`py-5 ${
                    index !== cart.length - 1
                      ? "border-b border-gray-200"
                      : ""
                  }`}
                >
                  <CartItem
                    item={item}
                    increaseQty={increaseQty}
                    decreaseQty={decreaseQty}
                    deleteItem={deleteItem}
                  />
                </div>
              ))}

              <div className="border-t border-gray-300 mt-6 pt-6">
                <div className="flex justify-between text-2xl font-bold">
                  <span>Total Price</span>

                  <span>
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={checkout}
                  className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg"
                >
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;