// src/pages/AccountPage.jsx (เวอร์ชัน "อัปเกรด" - นับวัน)

import React, { useState, useEffect } from 'react';
import './AccountPage.css'; 
import { auth, db } from '../firebase/config';

// --- 1. Import เครื่องมือทั้งหมดที่เราต้องใช้ ---
import { 
  doc, 
  getDoc, 
  collection, 
  getDocs, 
  query, 
  orderBy 
} from 'firebase/firestore';

function AccountPage() {
  // --- 2. State สำหรับ "ข้อมูลโปรไฟล์" ---
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // --- 3. State "ใหม่" สำหรับ "ประวัติการล็อกอิน" ---
  const [loginHistory, setLoginHistory] = useState([]); // กล่องเก็บ "รายการ" (สำหรับโชว์)
  const [uniqueLoginDays, setUniqueLoginDays] = useState(0); // กล่องเก็บ "ตัวเลข" (สำหรับสรุป)
  
  const [historyLoading, setHistoryLoading] = useState(true);

  // --- 4. "useEffect" "เก่า" (สำหรับดึง "userData") ---
  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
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
        console.error("Error fetching user data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []); // [] = ทำงานแค่ครั้งเดียว

  // --- 5. "useEffect" "ใหม่" (ที่ "อัปเกรด" แล้ว) ---
  useEffect(() => {
    const fetchLoginHistory = async () => {
      setHistoryLoading(true);
      try {
        const user = auth.currentUser;
        if (user) {
          const q = query(
            collection(db, 'users', user.uid, 'logins'),
            orderBy('timestamp', 'desc') 
          );
          
          const querySnapshot = await getDocs(q);
          
          // --- 6. "ตรรกะ" (Logic) ใหม่ ---
          const timestamps = []; // กล่องเก็บ "Date Object"
          const uniqueDayStrings = new Set(); // "ตะกร้า" เก็บวันที่ไม่ซ้ำ

          querySnapshot.docs.forEach(doc => {
            const data = doc.data();
            if (data.timestamp) {
              const jsDate = data.timestamp.toDate(); // 6.1 แปลงเป็น "Date"
              timestamps.push(jsDate); // 6.2 เก็บ Date
              
              // 6.3 แปลงเป็น "สตริง" (YYYY-MM-DD) เพื่อเช็กซ้ำ
              const dayString = jsDate.toISOString().split('T')[0];
              uniqueDayStrings.add(dayString); // 6.4 "Set" จะเก็บ "วัน" ที่ไม่ซ้ำให้เรา
            }
          });
          
          // --- 7. "บันทึก" ผลลัพธ์ (ลง State) ---
          
          // 7.1 "บันทึกตัวเลข" (ที่เราต้องการ)
          setUniqueLoginDays(uniqueDayStrings.size); 
          
          // 7.2 "บันทึกรายการ" (สำหรับโชว์ 10 อันล่าสุด)
          const historyStrings = timestamps.map(date => {
            return date.toLocaleString('th-TH', {
              dateStyle: 'medium',
              timeStyle: 'medium'
            });
          });
          setLoginHistory(historyStrings); 
        }
      } catch (err) {
        console.error("Error fetching login history:", err);
      } finally {
        setHistoryLoading(false);
      }
    };
    
    // (เราจะเริ่มดึง "ประวัติ" ก็ต่อเมื่อ "ข้อมูล" user โหลดเสร็จแล้ว)
    if (!loading && userData) {
      fetchLoginHistory();
    }
  }, [loading, userData]); // <-- ทำงานเมื่อ "loading" หรือ "userData" เปลี่ยน

  // --- 8. "โครงสร้าง" (HTML) ---
  if (loading) return <h1>กำลังโหลดข้อมูลโปรไฟล์...</h1>;
  if (!userData) return <h1>ไม่พบข้อมูลผู้ใช้</h1>;

  return (
    <div className="account-page">
      {/* (Header Bar ของคุณจะถูกใส่โดย MainLayout.jsx อัตโนมัติ) */}

      <div className="account-content">
        <h2>โปรไฟล์ของฉัน</h2>

        {/* --- 9. ส่วน "โปรไฟล์" (โค้ดเก่าของคุณ) --- */}
        <div className="profile-details">
          <div className="profile-avatar">
            {/* (รูปโปรไฟล์) */}
          </div>
          <div className="profile-info">
            <p><strong>Username:</strong> {userData.username}</p>
            <p><strong>Email:</strong> {userData.email}</p>
            <p><strong>เพศ:</strong> {userData.gender}</p>
            <p><strong>อายุ:</strong> {userData.age}</p>
            <p><strong>อาชีพ:</strong> {userData.occupation}</p>
            <p><strong>คะแนนสะสม:</strong> {userData.score} points</p>
          </div>
        </div>
        
        {/* --- 10. "อัปเดต" ส่วนแสดงผล --- */}
        <div className="history-section">
          
          {/* --- 10.1 "เปลี่ยน" มาใช้ "ตัวเลข" ที่ถูกต้อง! --- */}
          <h3>ประวัติการเข้าใช้งาน (ทั้งหมด {uniqueLoginDays} วัน)</h3>
          
          {historyLoading ? (
            <p>กำลังโหลดประวัติ...</p>
          ) : (
            <ul>
              {/* 10.2 "แสดง" 3 ครั้งล่าสุด (เหมือนเดิม) */}
              {loginHistory.slice(0, 3).map((time, index) => (
                <li key={index}>{time}</li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}

export default AccountPage;