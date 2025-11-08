// src/components/ProfileMenu.jsx

import React from 'react';
import './ProfileMenu.css';
import { useNavigate } from 'react-router-dom';

// props คือ "ข้อมูล" ที่ถูกส่งมาจากแม่ (HomePage)
function ProfileMenu({ onSignOut }) { 
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <div className="profile-menu">
      <ul>
        {/* 1. ปุ่มไปหน้า Account */}
        <li onClick={() => handleNavigate('/account')}>
          Profile (บัญชี)
        </li>
        {/* 2. ปุ่มไปหน้า About Us */}
        <li onClick={() => handleNavigate('/about')}>
          About Us (เกี่ยวกับเรา)
        </li>
        {/* 3. ปุ่มออกจากระบบ */}
        <li className="menu-signout" onClick={onSignOut}>
          Sign out (ออกจากระบบ)
        </li>
      </ul>
    </div>
  );
}

export default ProfileMenu;