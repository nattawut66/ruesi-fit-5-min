// src/components/MainLayout.jsx

import React, { useState } from 'react';
import { useNavigate, Outlet } from 'react-router-dom'; // <-- 1. Import "Outlet"
import './MainLayout.css'; // <-- 2. Import CSS ที่เพิ่งสร้าง

// -- 3. Import ทุกอย่างที่ Header ต้องใช้ --
import { auth } from '../firebase/config';
import { signOut } from 'firebase/auth';
import ProfileMenu from './ProfileMenu'; // Import เมนูของเรา
import myLogo from '../assets/pro.png';

function MainLayout() {
  const navigate = useNavigate();
  
  // -- 4. "สมอง" ทั้งหมด ถูกย้ายมาอยู่ที่นี่! --
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      // "ยาม" ใน App.jsx จะเด้งไปหน้า Login ให้เอง
    } catch (err) {
      console.error("Error signing out:", err);
    }
  };

  // -- 5. "โครง" ของ Layout --
  return (
    <div className="layout-container">
      
      {/* --- ส่วน Header (มีสมองครบ) --- */}
      <header className="header-bar">
        <div className="header-logo" onClick={() => navigate('/home')}>
  {/* 2. เปลี่ยนเป็น <img /> */}
  <img src={myLogo} alt="Ruesi Relax Logo" height="70" /><span>RuesiFit 5 Min</span> 
  {/* (ปรับ "height" (ความสูง) ได้ตามต้องการ) */}
</div>
        <div 
          className="profile-icon" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {/* (รูปโปรไฟล์) */}
        </div>
      </header>

      {/* --- ส่วนแสดงเมนู (เหมือนเดิม) --- */}
      {isMenuOpen && <ProfileMenu onSignOut={handleSignOut} />}

      {/* --- 6. "พื้นที่ฉาย" (จุดที่สำคัญที่สุด) --- */}
      <main className="layout-content-area">
        <Outlet /> {/* <-- "Outlet" คือจุดที่จะฉาย Home, Account, About */}
      </main>
      
    </div>
  );
}

export default MainLayout;