// src/pages/SignUpPage.jsx

import React, { useState } from 'react'; // <-- 1. Import useState เพื่อสร้าง "กล่องเก็บ" ข้อมูล
import { useNavigate } from 'react-router-dom';
import './SignUpPage.css'; // <-- 2. Import CSS ที่เราเพิ่งสร้าง

// -- 3. Import ทุกอย่างที่ต้องใช้จาก FIREBASE --
import { auth, db } from '../firebase/config'; // Import "กุญแจ" ของเรา
import { createUserWithEmailAndPassword } from 'firebase/auth'; // Import "เครื่องมือ" สร้าง User
import { setDoc, doc } from 'firebase/firestore'; // Import "เครื่องมือ" บันทึกข้อมูล

function SignUpPage() {
  const navigate = useNavigate();

  // --- 4. สร้าง "กล่องเก็บ" (State) สำหรับทุกช่อง ---
  // [ตัวแปร, ฟังก์ชันสำหรับแก้] = useState(ค่าเริ่มต้น);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [occupation, setOccupation] = useState('');
  const [error, setError] = useState(null); // กล่องเก็บ Error

  // --- 5. "สมอง" ที่จะทำงานตอนกดปุ่ม ---
  const handleSignUp = async (e) => {
    e.preventDefault(); // ป้องกันไม่ให้หน้าเว็บ "รีเฟรช"
    setError(null); // ล้าง Error เก่า

    try {
      // 6. ส่ง Email, Password ไปสร้างบัญชีที่ "Authentication"
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user; // ดึงข้อมูล user ที่เพิ่งสร้าง

      // 7. ถ้าสำเร็จ, ให้สร้าง "เอกสาร" (doc) ใน "Firestore"
      // เราจะใช้ user.uid (ID เฉพาะตัว) เป็นชื่อเอกสาร
      await setDoc(doc(db, 'users', user.uid), {
        username: username,
        email: email,
        gender: gender,
        age: Number(age), // แปลงอายุเป็นตัวเลข
        occupation: occupation,
        score: 0, // ให้คะแนนเริ่มต้นเป็น 0
        visitDates: [], // สร้าง array ว่างๆ ไว้เก็บวันทีมา
      });

      // 8. ถ้าทุกอย่างจบ, พาผู้ใช้ไปหน้า Home
      navigate('/home');

    } catch (err) {
      // 9. ถ้ามีปัญหา (เช่น อีเมลซ้ำ, พาสเวิร์ดสั้นไป)
      console.error("Error signing up: ", err.message);
      setError(err.message); // เก็บข้อความ Error ไว้แสดงผล
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container"> {/* ใช้สไตล์จาก CSS */}
        <h2>Create an Account</h2>

        {/* 10. "โครง" (Form) 
            เราจะเชื่อม "กล่องเก็บ" (State) เข้ากับช่อง Input
            value={username} -> ให้แสดงค่าจาก "กล่อง"
            onChange={e => setUsername(e.target.value)} -> ถ้าพิมพ์อะไร ให้เอาไป "ใส่กล่อง"
        */}
        <form onSubmit={handleSignUp}>
          <input
            type="text"
            placeholder="Username"
            className="signup-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="signup-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password (min. 6 characters)"
            className="signup-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="เพศ (Gender)"
            className="signup-input"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          />
          <input
            type="number"
            placeholder="อายุ (Age)"
            className="signup-input"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <input
            type="text"
            placeholder="อาชีพ (Occupation)"
            className="signup-input"
            value={occupation}
            onChange={(e) => setOccupation(e.target.value)}
          />
          
          <button type="submit" className="signup-button">
            Register
          </button>
        </form>

        {/* 11. แสดง Error ถ้ามี */}
        {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}

        <p className="login-link">
          Already have an account? 
          <span onClick={() => navigate('/login')}> Sign In</span>
        </p>
      </div>
    </div>
  );
}

export default SignUpPage;