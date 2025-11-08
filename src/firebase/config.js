// src/firebase/config.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// --- วางโค้ด FIREBASECONFIG ที่คุณก๊อปมา วางแทนที่ตรงนี้ ---
const firebaseConfig = {
  apiKey: "AIzaSyDo3YJE07H34_GwJ5SwsawFHg4v6YyWrtg",
  authDomain: "ruesi-fit-5-min.firebaseapp.com",
  projectId: "ruesi-fit-5-min",
  storageBucket: "ruesi-fit-5-min.firebasestorage.app",
  messagingSenderId: "419090562531",
  appId: "1:419090562531:web:9362447d3d2e0b12edb4d6"
};
// ----------------------------------------------------

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ส่งออก "บริการ" ที่เราจะเรียกใช้ในหน้าอื่นๆ
export const auth = getAuth(app); // ส่งออกระบบสมาชิก
export const db = getFirestore(app); // ส่งออกฐานข้อมูล