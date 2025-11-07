import { useState } from "react";
import MenuCard from "../components/MenuCard";
import Cart from "../components/Cart";
import "./OrderPage.css";

function OrderPage({ menuData, menus, onCreateOrder }) {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (item) => {
    // 재고 확인
    const menuStock = menus.find((menu) => menu.name === item.name);
    const currentCartQuantity = cartItems
      .filter((cartItem) => cartItem.name === item.name)
      .reduce((sum, cartItem) => sum + cartItem.quantity, 0);

    if (menuStock && menuStock.stock <= currentCartQuantity) {
      alert(`${item.name}의 재고가 부족합니다.`);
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
      alert("장바구니가 비어있습니다.");
      return;
    }

    // 재고 확인
    for (const item of cartItems) {
      const menuStock = menus.find((menu) => menu.name === item.name);
      if (!menuStock || menuStock.stock < item.quantity) {
        alert(`${item.name}의 재고가 부족합니다.`);
        return;
      }
    }

    // 주문 처리
    const totalPrice = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    onCreateOrder(cartItems);

    alert(`주문이 완료되었습니다!\n총 금액: ${totalPrice.toLocaleString()}원`);

    // 장바구니 초기화
    setCartItems([]);
  };

  return (
    <div className="order-page">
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
        <Cart cartItems={cartItems} onOrder={handleOrder} />
      </div>
    </div>
  );
}

export default OrderPage;
