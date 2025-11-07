import { useState } from "react";
import MenuCard from "../components/MenuCard";
import Cart from "../components/Cart";
import "./OrderPage.css";

// 메뉴 데이터
const menuData = [
  {
    id: 1,
    name: "아메리카노(ICE)",
    price: 4000,
    description: "깔끔한 설명...",
    image:
      "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name: "아메리카노(HOT)",
    price: 4000,
    description: "깔끔한 설명...",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name: "카페라떼",
    price: 5000,
    description: "깔끔한 설명...",
    image:
      "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name: "카푸치노",
    price: 5000,
    description: "부드러운 우유 거품이 특징인 커피",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name: "바닐라라떼",
    price: 5500,
    description: "달콤한 바닐라 향이 가득한 라떼",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
  },
  {
    id: 6,
    name: "카라멜 마키아또",
    price: 5500,
    description: "달콤한 카라멜 시럽과 우유의 조화",
    image:
      "https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=400&h=300&fit=crop",
  },
];

function OrderPage() {
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (item) => {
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

    // 주문 처리 로직 (추후 API 연동)
    const totalPrice = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    alert(`주문이 완료되었습니다!\n총 금액: ${totalPrice.toLocaleString()}원`);

    // 장바구니 초기화
    setCartItems([]);
  };

  return (
    <div className="order-page">
      <div className="menu-section">
        <div className="menu-grid">
          {menuData.map((menu) => (
            <MenuCard key={menu.id} menu={menu} onAddToCart={handleAddToCart} />
          ))}
        </div>
      </div>

      <div className="cart-section">
        <Cart cartItems={cartItems} onOrder={handleOrder} />
      </div>
    </div>
  );
}

export default OrderPage;
