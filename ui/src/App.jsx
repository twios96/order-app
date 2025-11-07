import { useState } from "react";
import OrderPage from "./pages/OrderPage";
import AdminPage from "./pages/AdminPage";
import "./App.css";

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

function App() {
  const [activeTab, setActiveTab] = useState("order");

  // 메뉴별 재고 관리
  const [menus, setMenus] = useState([
    { id: 1, name: "아메리카노(ICE)", stock: 10 },
    { id: 2, name: "아메리카노(HOT)", stock: 10 },
    { id: 3, name: "카페라떼", stock: 8 },
    { id: 4, name: "카푸치노", stock: 8 },
    { id: 5, name: "바닐라라떼", stock: 5 },
    { id: 6, name: "카라멜 마키아또", stock: 7 },
  ]);

  // 주문 목록 관리
  const [orders, setOrders] = useState([]);

  // 주문 처리 함수
  const handleCreateOrder = (cartItems) => {
    const now = new Date();
    const timeString = `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(
      now.getHours()
    ).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    const totalPrice = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const newOrder = {
      id: Date.now(),
      time: timeString,
      items: cartItems.map((item) => ({
        menu: item.name,
        quantity: item.quantity,
        options: item.options || [],
      })),
      total: totalPrice,
      status: "주문 접수",
    };

    // 주문 추가
    setOrders((prevOrders) => [newOrder, ...prevOrders]);

    // 재고 감소
    setMenus((prevMenus) =>
      prevMenus.map((menu) => {
        const orderedItem = cartItems.find((item) => item.name === menu.name);
        if (orderedItem && menu.stock >= orderedItem.quantity) {
          return { ...menu, stock: menu.stock - orderedItem.quantity };
        }
        return menu;
      })
    );
  };

  // 재고 증가
  const increaseStock = (menuId) => {
    setMenus(
      menus.map((menu) =>
        menu.id === menuId ? { ...menu, stock: menu.stock + 1 } : menu
      )
    );
  };

  // 재고 감소
  const decreaseStock = (menuId) => {
    setMenus(
      menus.map((menu) =>
        menu.id === menuId && menu.stock > 0
          ? { ...menu, stock: menu.stock - 1 }
          : menu
      )
    );
  };

  // 주문 상태 변경
  const changeOrderStatus = (orderId) => {
    setOrders(
      orders.map((order) => {
        if (order.id === orderId) {
          if (order.status === "주문 접수") {
            return { ...order, status: "제조 중" };
          } else if (order.status === "제조 중") {
            return { ...order, status: "제조 완료" };
          }
        }
        return order;
      })
    );
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="brand-logo">최지은님의 카페테리아 입니다</h1>
          <nav className="tab-nav">
            <button
              className={`tab-button ${activeTab === "order" ? "active" : ""}`}
              onClick={() => setActiveTab("order")}
            >
              주문하기
            </button>
            <button
              className={`tab-button ${activeTab === "admin" ? "active" : ""}`}
              onClick={() => setActiveTab("admin")}
            >
              관리자
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeTab === "order" ? (
          <OrderPage
            menuData={menuData}
            menus={menus}
            onCreateOrder={handleCreateOrder}
          />
        ) : (
          <AdminPage
            menus={menus}
            orders={orders}
            onIncreaseStock={increaseStock}
            onDecreaseStock={decreaseStock}
            onChangeOrderStatus={changeOrderStatus}
          />
        )}
      </main>
    </div>
  );
}

export default App;
