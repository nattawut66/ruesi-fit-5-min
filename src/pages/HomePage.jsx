// src/pages/HomePage.jsx

import React, { useState, useEffect } from 'react';
import './HomePage.css'; // <-- CSS ของมันเอง (ที่เหลือแต่ส่วน score)
import { Link } from 'react-router-dom';

// -- 1. Import "กุญแจ" และ "เครื่องมือ" Firestore (อันนี้ยังต้องใช้) --
import { auth, db } from '../firebase/config';
import { doc, getDoc } from 'firebase/firestore';

// --- 1. เพิ่ม IMPORT รูปภาพเหล่านี้ (แก้ชื่อไฟล์ให้ตรง) ---
import rank1Symbol from '../assets/rank1.jpg';
import rank2Symbol from '../assets/rank2.png';
import rank3Symbol from '../assets/rank3.png';
import rank4Symbol from '../assets/rank4.png';
import rank5Symbol from '../assets/rank5.png';
import challengeIcon from '../assets/try.png';
import knowledgeIcon from '../assets/book.png';
// ---
// (Import รูปภาพต่างๆ... เหมือนเดิม)

function HomePage() {
  // -- 2. "สมอง" ที่เกี่ยวกับ "หน้า Home" เท่านั้น --
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // -- 3. "useEffect" (ดึงข้อมูล) ยังอยู่เหมือนเดิม --
  useEffect(() => {
    const fetchUserData = async () => {
      // ( ... โค้ดดึงข้อมูล user เหมือนเดิมเป๊ะ ... )
      try {
        const user = auth.currentUser;
        if (user) {
          const userDocRef = doc(db, 'users', user.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            setUserData(userDoc.data());
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  // -- 4. "getRankSymbol" ยังอยู่เหมือนเดิม --
  const getRankSymbol = () => {
  if (!userData) return rank1Symbol; // ถ้ายังโหลดไม่เสร็จ, โชว์ Rank 1 ไปก่อน

  // --- 2. นี่คือตรรกะ "เปลี่ยนรูป" ตามคะแนน! ---
  if (userData.score >= 40) {
    return rank5Symbol;
  } else if (userData.score >= 30) {
    return rank4Symbol;
  } else if (userData.score >= 20) {
    return rank3Symbol;
  } else if (userData.score >= 10) {
    return rank2Symbol;
  } else {
    return rank1Symbol;
  }
};
  
  // -- 5. หน้าจอ "กำลังโหลด" ยังอยู่เหมือนเดิม --
  if (loading) {
    return <h1>กำลังดึงข้อมูลผู้ใช้...</h1>;
  }
  if (!userData) {
    return <h1>ไม่พบข้อมูลผู้ใช้</h1>;
  }

  // -- 6. "โครงสร้าง" (HTML) ที่เหลือแต่ "ไส้ใน" --
  return (
    <> {/* <-- เราไม่ต้องใช้ <div className="home-page"> อีกแล้ว */}
      
      {/* (Header หายไปแล้ว เพราะไปอยู่ใน MainLayout) */}

      {/* --- ส่วนเนื้อหาหลัก (เริ่มตรงนี้เลย) --- */}
      <section className="score-display">
        <img src={getRankSymbol()} alt="Rank Symbol" className="rank-symbol" />
        <div className="score-text">
          <h1>{userData.score} POINTS</h1>
          <p>สวัสดี, {userData.username}!</p>
        </div>
      </section>

      <section className="menu-buttons">
  <Link to="/challenge" className="menu-button">
    {/* --- 3. เปลี่ยน src --- */}
    <img src={challengeIcon} alt="Challenge" />
    <span>ท้าทาย</span>
  </Link>
  <Link to="/knowledge" className="menu-button">
    {/* --- 4. เปลี่ยน src --- */}
    <img src={knowledgeIcon} alt="Knowledge" />
    <span>คลังความรู้</span>
  </Link>
</section>
      
    </>
  );
}

export default HomePage;