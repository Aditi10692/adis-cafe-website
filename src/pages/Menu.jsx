import React, { useState } from "react";
import "../styles/menu.css";

function Menu() {
  const [quantities, setQuantities] = useState({});

  const increase = (item) => {
    setQuantities({
      ...quantities,
      [item]: (quantities[item] || 0) + 1,
    });
  };

  const decrease = (item) => {
    if ((quantities[item] || 0) > 0) {
      setQuantities({
        ...quantities,
        [item]: quantities[item] - 1,
      });
    }
  };

  const prices = {
    Espresso: 120,
    Cappuccino: 180,
    Latte: 200,
    Croissant: 150,
    Muffin: 120,
    Brownie: 180,
    Cheesecake: 250,
    Tiramisu: 280,
    "Red Velvet": 220,
    "Cold Coffee": 220,
    Mojito: 180,
    "Iced Tea": 160,
  };

  const orderedItems = Object.entries(
    quantities
  ).filter(([_, qty]) => qty > 0);

  const totalPrice = orderedItems.reduce(
    (total, [item, qty]) =>
      total + prices[item] * qty,
    0
  );

  const placeOrder = () => {
    if (orderedItems.length === 0) {
      alert("Please add items first.");
      return;
    }

    alert(
      `☕ Order Placed Successfully!\n\nTotal Amount: ₹${totalPrice}`
    );

    setQuantities({});
  };

  const menuItems = [
    {
      name: "Cappuccino",
      price: "₹180",
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
    },
    {
      name: "Cafe Latte",
      price: "₹220",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
    },
    {
      name: "Cheesecake",
      price: "₹280",
      image:
        "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800",
    },
    {
      name: "Chocolate Brownie",
      price: "₹220",
      image:
        "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
    },
    {
      name: "Blueberry Muffin",
      price: "₹190",
      image:
        "https://images.unsplash.com/photo-1586985289906-406988974504?w=800",
    },
    {
      name: "Iced Coffee",
      price: "₹240",
      image:
        "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800",
    },
  ];

  const menuSections = [
    {
      title: "Coffee",
      items: [
        ["Espresso", 120],
        ["Cappuccino", 180],
        ["Latte", 200],
      ],
    },
    {
      title: "Bakery",
      items: [
        ["Croissant", 150],
        ["Muffin", 120],
        ["Brownie", 180],
      ],
    },
    {
      title: "Desserts",
      items: [
        ["Cheesecake", 250],
        ["Tiramisu", 280],
        ["Red Velvet", 220],
      ],
    },
    {
      title: "Beverages",
      items: [
        ["Cold Coffee", 220],
        ["Mojito", 180],
        ["Iced Tea", 160],
      ],
    },
  ];

  return (
    <div className="menu-page">

      <h1>Our Signature Menu</h1>

      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <div className="menu-card" key={index}>
            <img
              src={item.image}
              alt={item.name}
            />

            <div className="menu-content">
              <h3>{item.name}</h3>
              <p>{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="menu-list-section">

        {menuSections.map(
          (section, sectionIndex) => (
            <div key={sectionIndex}>

              <h2>{section.title}</h2>

              <div className="menu-list">
                {section.items.map(
                  ([item, price]) => (
                    <div
                      className="menu-item"
                      key={item}
                    >
                      <span>{item}</span>

                      <div className="order-controls">

                        <button
                          onClick={() =>
                            decrease(item)
                          }
                        >
                          −
                        </button>

                        <span>
                          {quantities[item] || 0}
                        </span>

                        <button
                          onClick={() =>
                            increase(item)
                          }
                        >
                          +
                        </button>

                        <span className="price">
                          ₹{price}
                        </span>

                      </div>
                    </div>
                  )
                )}
              </div>

            </div>
          )
        )}

      </div>

      <div className="cart-section">

        <h2>🛒 Your Order</h2>

        {orderedItems.length === 0 ? (
          <p>No items selected yet.</p>
        ) : (
          <>
            {orderedItems.map(
              ([item, qty]) => (
                <div
                  className="cart-item"
                  key={item}
                >
                  <span>
                    {item} × {qty}
                  </span>

                  <span>
                    ₹
                    {prices[item] * qty}
                  </span>
                </div>
              )
            )}

            <div className="cart-total">
              Total: ₹{totalPrice}
            </div>

            <button
              className="place-order-btn"
              onClick={placeOrder}
            >
              Place Order
            </button>
          </>
        )}

      </div>

    </div>
  );
}

export default Menu;