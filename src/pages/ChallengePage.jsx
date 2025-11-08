// src/pages/ChallengePage.jsx (เวอร์ชัน "Reset" - ไม่มี AI)

import React, { useState, useEffect, useRef } from 'react';
import './ChallengePage.css';

// (เรา "ไม่" import TensorFlow หรือ PoseDetection อีกต่อไป!)

function ChallengePage() {
  const webcamRef = useRef(null);
  const [loading, setLoading] = useState(true);

  // --- "สมองหลัก" (useEffect) ---
  useEffect(() => {

    // ฟังก์ชันสำหรับ "เปิดกล้อง" (แบบ "ง่าย")
    const setupWebcam = async () => {
      setLoading(true);
      try {
        // --- A. "ขอ" กล้อง ---
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { width: 640, height: 480 } 
        });

        // --- B. "ต่อ" กล้อง (ถ้าสำเร็จ) ---
        if (webcamRef.current) {
          webcamRef.current.srcObject = stream;
          webcamRef.current.onloadedmetadata = () => {
            webcamRef.current.play(); 
            setLoading(false); // ซ่อน "กำลังโหลด"
          };
        }
      } catch (err) {
        // --- C. "ถ้า" ผู้ใช้ "บล็อก" กล้อง ---
        console.error("--- ERROR CAUGHT (Webcam) ---", err); 
        setLoading(false); // ซ่อน "กำลังโหลด"
      }
    };

    setupWebcam(); // สั่ง "เริ่มต้น"

    // --- D. "ฟังก์ชันเก็บกวาด" ---
    return () => {
      console.log("Cleaning up camera...");
      if (webcamRef.current && webcamRef.current.srcObject) {
        const stream = webcamRef.current.srcObject;
        const tracks = stream.getTracks();
        tracks.forEach(track => track.stop()); // หยุดการทำงานของกล้อง
      }
    };
  }, []); // [] = ทำงานแค่ครั้งเดียว

  // --- E. "โครงสร้าง" (HTML) (ที่ "ไม่" มี Canvas) ---
  return (
    <div className="challenge-page-container">
      {/* (ฝั่งซ้าย: วิดีโอตัวอย่าง) */}
      <div className="preview-wrapper">
        <h2>ท่าที่ 1: ท่าแก้ลมเวลศีรษะ </h2>
        <video src={"/videos/pose2.mp4"} className="preview-video" controls loop />
        <p>คำอธิบาย
          ให้นั่งขัดสมาธิ มือทั้งสองวางบนหัวเข่า ตัวตรงมือขวาวางไว้บริเวณท้ายทอยหรือหลังหูขวา สูดลมหายใจเข้า ยืดตัวตรงจากนั้นใช้มือขวาดันศีรษะไปทางซ้ายเบา ๆ ค้างไว้ 10 วินาทีค่อย ๆ ผ่อนลมหายใจออกแล้วหันกลับมามองตรง
ทำสลับอีกข้าง โดยใช้มือซ้ายวางท้ายทอย แล้วดันศีรษะไปทางขวา ทำข้างละ 3 ครั้งค่ ท่านี้ช่วยลดอาการปวดศีรษะจากความเครียด และช่วยเพิ่มความยืดหยุ่นของกล้ามเนื้อคอและไหล่</p>
      </div>

      {/* (ฝั่งขวา: กล้อง "เท่านั้น") */}
      <div className="camera-wrapper">
        {loading && (
          <p className="loading-text">กำลังรออนุญาตกล้อง...</p>
        )}

        {/* (เรา "ลบ" <canvas> ทิ้งไปแล้ว!) */}
        <video 
          ref={webcamRef} 
          className="camera-feed" 
          autoPlay 
          playsInline 
          muted 
        />
      </div>
    </div>
  );
}

export default ChallengePage;