import { useState } from "react";
import OrderPage from "./pages/OrderPage";
import AdminPage from "./pages/AdminPage";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("order");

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
        {activeTab === "order" ? <OrderPage /> : <AdminPage />}
      </main>
    </div>
  );
}

export default App;
