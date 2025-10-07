import React, { useEffect, useState } from "react";
import "./checkout.css";
import { useNavigate } from "react-router-dom";

const PaymentMethod = ({ onBack }) => {

  const [users, setUsers] = useState([]);
  const totalPayment = localStorage.getItem("totalPayment") || "0";
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    async function fetchUser() {
      try {
        const { GetUserById } = await import("../services/ConnectToApi");
        const response = await GetUserById(userId);
        let data = response.data;
        if (!Array.isArray(data)) {
          data = data ? [data] : [];
        }
        setUsers(data);
        console.log("Fetched users:", data);
      } catch (error) {
        setUsers([]);
        console.error("Error fetching users:", error);
      }
    }

    fetchUser();
  }, []);

  const navigate = useNavigate();

  const handleConfirm = () => {
    alert("Đặt hàng thành công!");
    navigate("/1");
  };

  return (
    <div className="checkout-container">
      <div className="checkout-header">
        <span className="back-btn" onClick={onBack}>←</span>
        <h2>Thanh toán</h2>
      </div>

      {/* Tabs */}
      <div className="checkout-tabs">
        <div className="tab">1. THÔNG TIN</div>
        <div className="tab active">2. THANH TOÁN</div>
      </div>

      {/* Order Summary */}
      <div className="section">
        <h3>Tóm tắt đơn hàng</h3>
        <ul className="summary-list">
          <li>Số lượng sản phẩm: <span>01</span></li>
          <li>Tổng tiền hàng: <span>{totalPayment}</span></li>
          <li>Phí vận chuyển: <span>Miễn phí</span></li>
          <li>Giảm giá trực tiếp: <span>-109.000đ</span></li>
        </ul>
        <p className="total">Tổng tiền: <b>{totalPayment - 109.000}</b></p>
      </div>

      {/* Payment Info */}
      <div className="section">
        <h3>THÔNG TIN THANH TOÁN</h3>
        <div className="payment-option">
          <span>Thanh toán sau khi nhận hàng  </span>
          <p className="discount">Giảm thêm tới 200.000đ</p>
        </div>
      </div>

      {/* Customer Info */}
      <div className="section">
        <h3>THÔNG TIN NHẬN HÀNG</h3>
        {/* <p><span className="tag">S-NULL</span> Nguyễn Hữu Quyền</p>
        <p>0347074509</p>
        <p>qn578389@gmail.com</p> */}
        
        {users.length > 0 ? (
          users.map((user) => (
            <div key={user.id} className="info-box">
              <div className="info-item">
                <p>Họ và tên: <span>{user.firstName}</span> <span>{user.lastName}</span> </p>
                <p>Số điện thoại: <span>{user.phoneNumber}</span></p>
                <p>Email: <span>{user.email}</span></p>
                <p>Địa chỉ: <span>{user.address}</span></p>
              </div> 
            </div>
          ))
          ) : (
          <p>Không có thông tin người dùng.</p>
          )
        };
      </div>

      {/* Footer */}
      <div className="checkout-footer">
        <p>Tổng tiền tạm tính: <b>{totalPayment - 109.000}</b></p>
        <button className="btn-primary" onClick={()=> handleConfirm()}>Xác nhận</button>
      </div>
    </div>
  );
};

export default PaymentMethod;