
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  // Cart state
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("shoply-cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  // Wishlist state
  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem("shoply-wishlist");
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    } catch {
      return [];
    }
  });

  // Order history
  const [orders, setOrders] = useState(() => {
    try {
      const savedOrders = localStorage.getItem("shoply-orders");
      return savedOrders ? JSON.parse(savedOrders) : [];
    } catch {
      return [];
    }
  });

  // Save cart
  useEffect(() => {
    localStorage.setItem("shoply-cart", JSON.stringify(cart));
  }, [cart]);

  // Save wishlist
  useEffect(() => {
    localStorage.setItem(
      "shoply-wishlist",
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  // Save orders
  useEffect(() => {
    localStorage.setItem("shoply-orders", JSON.stringify(orders));
  }, [orders]);

  // Add product to cart
  function addToCart(product) {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  }

  // Remove product from cart
  function removeFromCart(productId) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId)
    );
  }

  // Update product quantity
  function updateQuantity(productId, quantity) {
    if (quantity < 1) return;

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  }

  // Wishlist toggle
  function toggleWishlist(product) {
    setWishlist((currentWishlist) => {
      const alreadySaved = currentWishlist.some(
        (item) => item.id === product.id
      );

      if (alreadySaved) {
        return currentWishlist.filter(
          (item) => item.id !== product.id
        );
      }

      return [...currentWishlist, product];
    });
  }

  // Check wishlist
  function isWishlisted(productId) {
    return wishlist.some((item) => item.id === productId);
  }

  // Place an order
  function placeOrder(customerDetails) {
    if (cart.length === 0) return null;

    const order = {
      id: Date.now(),
      items: [...cart],
      total: cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
      customer: customerDetails,
      date: new Date().toISOString(),
    };

    setOrders((currentOrders) => [
      order,
      ...currentOrders,
    ]);

    setCart([]);

    return order;
  }

  // Cart count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartCount,
        wishlist,
        toggleWishlist,
        isWishlisted,
        orders,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
