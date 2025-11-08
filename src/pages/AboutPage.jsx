// src/pages/AboutPage.jsx

import React from 'react';
import './AboutPage.css';
import companyLogo from '../assets/logoAir.png';

// (หน้า About นี้ก็จะยังไม่มี Header Bar เหมือนกัน)
// (เดี๋ยวเราแก้ทีเดียวครับ)
// import companyLogo from '../assets/company-logo.png'; // (ดึงจากไดรฟ์)

function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-content">
        {/* <img src={companyLogo} alt="ตราสัญลักษณ์" /> */}
        <img src={companyLogo} alt="ตราสัญลักษณ์" />

        <h2>เกี่ยวกับเรา</h2>
        <p>
          จัดทำโดย นักเรียนพยาบาลทหารอากาศ ชั้นปีที่ 3
          ในรายวิชา นวัตกรรมทางการพยาบาล <br /><br />นพอ.กาญจน์สุดา เหล่าบุตรดี<br />นพอ.ณัฐวุฒิ แสงคร้าม<br />นพอ.ตรีสุคนธ์ ยศแก้ว<br />นพอ.
เนตรชนก ชูหนู<br />นพอ.เบญจมาภรณ์ เกตุมณี<br />นพอ.ประชาธิปไตย ปู่คาน<br />นพอ.ปรียาภรณ์ ทองอำพันธ์<br />นพอ.
สุภานัน ธรรมรักษา 
          {/* (เดี๋ยวคุณใส่ข้อมูลเพิ่มตรงนี้) */}
        </p>

        <h2 className="form-title">ร่วมตอบแบบสอบถามความพึงพอใจการใช้งาน</h2>

        {/* (ใส่ลิงก์ Google Form Embed ของคุณตรง src) */}
        <iframe 
          src="https://docs.google.com/forms/d/e/1FAIpQLSehMViuXzUOEefmGAQfx4kS4UR_EJGZoKuPYqpmyGIQMM1Iuw/viewform" 
          className="google-form-embed"
          frameBorder="0" 
          marginHeight="0" 
          marginWidth="0">
          Loading…
        </iframe>
      </div>
    </div>
  );
}

export default AboutPage;