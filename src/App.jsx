// src/App.jsx (เวอร์ชัน "รวมร่าง" ที่ถูกต้อง)

// --- 1. Clean Import Block (รวมทุกอย่างที่จำเป็น) ---
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// --- Page Imports ---
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import HomePage from './pages/HomePage';
import ChallengePage from './pages/ChallengePage';
import KnowledgePage from './pages/KnowledgePage';
import AccountPage from './pages/AccountPage';
import AboutPage from './pages/AboutPage';

// --- Layout Import ---
import MainLayout from './components/MainLayout';

// --- Firebase Imports (Auth & DB) ---
import { auth, db } from './firebase/config';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

function App() {
  // --- 2. State Hooks (ทั้ง 3 ตัว) ---
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionLogged, setSessionLogged] = useState(false);

  // --- 3. ฟังก์ชันสำหรับ "ยิง" ข้อมูล (จาก "บทที่ 16") ---
  const logUserSession = async (userId) => {
    try {
      const loginsCollectionRef = collection(db, 'users', userId, 'logins');
      await addDoc(loginsCollectionRef, {
        timestamp: serverTimestamp()
      });
      console.log("User session logged successfully!");
    } catch (err) {
      console.error("Error logging session: ", err);
    }
  };

  // --- 4. "useEffect" (อันเดียว... ที่ "สมบูรณ์") ---
  // (นี่คือการ "รวม" บทที่ 8 และ 16 เข้าด้วยกัน)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // 4.1 "ล็อกอิน"
        setCurrentUser(user);
        
        // 4.2 "บันทึกประวัติ" (ถ้ายังไม่ได้บันทึก)
        if (!sessionLogged) { 
          logUserSession(user.uid);
          setSessionLogged(true);
        }
        
      } else {
        // 4.3 "ล็อกเอาต์"
        setCurrentUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe(); 
  }, [sessionLogged]); // <-- ใช้ [sessionLogged] ถูกต้องแล้ว

  // --- 5. หน้าจอ "กำลังโหลด" ---
  if (loading) {
    return <h1>กำลังโหลด...</h1>;
  }

  // --- 6. "สารบัญ" (Routes) (จาก "บทที่ 11") ---
  return (
    <Routes>
      {/* --- ส่วนที่ยังไม่ล็อกอิน --- */}
      {!currentUser && (
        <>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="*" element={<Navigate to="/login" />} /> 
        </>
      )}

      {/* --- ส่วนที่ล็อกอินแล้ว --- */}
      {currentUser && (
        <>
          <Route element={<MainLayout />}>
            <Route path="/home" element={<HomePage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/knowledge" element={<KnowledgePage />} />
            <Route path="/challenge" element={<ChallengePage />} />
          </Route>
          
          <Route path="/login" element={<Navigate to="/home" />} />
          <Route path="/signup" element={<Navigate to="/home" />} />
          <Route path="/" element={<Navigate to="/home" />} />
        </>
      )}
    </Routes>
  );
}

export default App;