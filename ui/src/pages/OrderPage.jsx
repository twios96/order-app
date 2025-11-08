import { useState } from "react";
import MenuCard from "../components/MenuCard";
import Cart from "../components/Cart";
import Toast from "../components/Toast";
import "./OrderPage.css";

function OrderPage({ menuData, menus, onCreateOrder }) {
  const [cartItems, setCartItems] = useState([]);
  const [toast, setToast] = useState(null);

  const handleAddToCart = (item) => {
    // 재고 확인
    const menuStock = menus.find((menu) => menu.name === item.name);
    const currentCartQuantity = cartItems
      .filter((cartItem) => cartItem.name === item.name)
      .reduce((sum, cartItem) => sum + cartItem.quantity, 0);

    if (menuStock && menuStock.stock <= currentCartQuantity) {
      setToast({
        message: `${item.name}의 재고가 부족합니다.`,
        type: "warning",
      });
      return;
    }

    setCartItems((prevItems) => {
      // 동일한 메뉴와 옵션이 있는지 확인
      const existingItemIndex = prevItems.findIndex(
        (cartItem) =>
          cartItem.id === item.id &&
          JSON.stringify(cartItem.options) === JSON.stringify(item.options)
      );

      if (existingItemIndex > -1) {
        // 기존 항목의 수량 증가
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += 1;
        return newItems;
      } else {
        // 새 항목 추가
        return [...prevItems, { ...item, quantity: 1 }];
      }
    });
  };

  const handleOrder = () => {
    if (cartItems.length === 0) {
      setToast({
        message: "장바구니가 비어있습니다.",
        type: "warning",
      });
      return;
    }

    // 재고 확인
    for (const item of cartItems) {
      const menuStock = menus.find((menu) => menu.name === item.name);
      if (!menuStock || menuStock.stock < item.quantity) {
        setToast({
          message: `${item.name}의 재고가 부족합니다.`,
          type: "error",
        });
        return;
      }
    }

    // 주문 처리
    const totalPrice = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    onCreateOrder(cartItems);

    setToast({
      message: `주문이 완료되었습니다! 총 금액: ${totalPrice.toLocaleString()}원`,
      type: "success",
    });

    // 장바구니 초기화
    setCartItems([]);
  };

  const handleUpdateQuantity = (index, newQuantity) => {
    // 재고 확인
    const item = cartItems[index];
    const menuStock = menus.find((menu) => menu.name === item.name);
    
    if (menuStock && menuStock.stock < newQuantity) {
      setToast({
        message: `${item.name}의 재고가 부족합니다. (재고: ${menuStock.stock}개)`,
        type: "warning",
      });
      return;
    }

    setCartItems((prevItems) => {
      const newItems = [...prevItems];
      newItems[index] = { ...newItems[index], quantity: newQuantity };
      return newItems;
    });
  };

  const handleRemoveItem = (index) => {
    setCartItems((prevItems) => prevItems.filter((_, i) => i !== index));
  };

  return (
    <div className="order-page">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="menu-section">
        <div className="menu-grid">
          {menuData.map((menu) => {
            const menuStock = menus.find((m) => m.name === menu.name);
            return (
              <MenuCard
                key={menu.id}
                menu={menu}
                stock={menuStock?.stock || 0}
                onAddToCart={handleAddToCart}
              />
            );
          })}
        </div>
      </div>

      <div className="cart-section">
        <Cart
          cartItems={cartItems}
          onOrder={handleOrder}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </div>
    </div>
  );
}

export default OrderPage;
