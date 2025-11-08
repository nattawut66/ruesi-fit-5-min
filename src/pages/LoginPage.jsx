// src/pages/LoginPage.jsx

import React, { useState } from 'react'; // <-- 1. Import useState สำหรับเก็บค่า
import './LoginPage.css';
import logo from '../assets/pro.png';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase/config'; // <-- 2. Import "กุญแจ" auth ของเรา
import { signInWithEmailAndPassword } from 'firebase/auth'; // <-- 3. Import "เครื่องมือ" ล็อกอิน

function LoginPage() {
  const navigate = useNavigate();

  // --- 4. สร้าง "กล่องเก็บ" ข้อมูลที่พิมพ์ ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const goToSignUp = () => {
    navigate('/signup');
  };

  // --- 5. "สมอง" ที่จะทำงานตอนกดปุ่ม Sign in ---
  const handleSignIn = async (e) => {
    e.preventDefault(); // ป้องกันหน้ารีเฟรช
    setError(null);

    try {
      // 6. ลองส่ง Email, Password ไปให้ Firebase ตรวจสอบ
      await signInWithEmailAndPassword(auth, email, password);
      
      // 7. ถ้าผ่าน (ไม่ Error) แปลว่าล็อกอินสำเร็จ!
      // พาไปหน้า Home
      navigate('/home'); 

    } catch (err) {
      // 8. ถ้าไม่ผ่าน (เช่น พาสเวิร์ดผิด, ไม่มีอีเมลนี้)
      console.error("Error signing in: ", err.message);
      setError("อีเมล หรือ พาสเวิร์ด ไม่ถูกต้อง"); // แสดง Error สวยๆ
    }
  };

  return (
    <div className="login-page">
      {/* 9. เปลี่ยน <div> เป็น <form> และเพิ่ม onSubmit */}
      <form className="login-container" onSubmit={handleSignIn}>
        <img src={logo} alt="Logo" className="login-logo" />

        {/* 10. แก้ placeholder และเชื่อม "กล่องเก็บ" */}
        <input
          type="email" 
          placeholder="Email" // <-- แก้เป็น Email
          className="login-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* 11. เปลี่ยน <button> เป็น type="submit" */}
        <button type="submit" className="login-button">
          Sign in
        </button>

        {/* 12. แสดง Error ถ้ามี */}
        {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}

        <p className="signup-link">
          Don't have an account.
          <span onClick={goToSignUp}> Sign Up</span>
        </p>
      </form> {/* <-- ปิด <form> */}
    </div>
  );
}

export default LoginPage;