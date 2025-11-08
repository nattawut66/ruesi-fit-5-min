// functions/src/index.ts (เวอร์ชัน "v2" - ที่ถูกต้อง)

// --- 1. "Import" แบบ "ใหม่" (v2) ---
import { onDocumentCreated } from "firebase-functions/v2/firestore"; // "ยาม" v2
import { initializeApp } from "firebase-admin/app"; // "แอดมิน" v2
import { getFirestore } from "firebase-admin/firestore"; // "โกดัง" v2
import * as logger from "firebase-functions/logger"; // "เครื่องดักฟัง" v2

// --- 2. "เริ่มต้น" (Initialize) แบบ "ใหม่" (v2) ---
initializeApp();
const db = getFirestore();

/**
 * "บทที่ 17" (เวอร์ชัน v2)
 * "ตื่น" เมื่อมี "เอกสาร" ใหม่ ถูก "สร้าง" (onDocumentCreated)
 * ที่ "path" (เส้นทาง) ของ /users/{userId}/logins/{loginId}
 */
export const updateUniqueLoginDays = onDocumentCreated("/users/{userId}/logins/{loginId}", async (event) => {

  // 3. "ดึง" userId (เช่น "User_A") ออกมาจาก "event" (v2)
  const userId = event.params.userId;

  // 4. "ชี้" ไปที่ "คอลเลกชันย่อย" (logins) ของ User คนนี้
  const loginsCollectionRef = db.collection("users").doc(userId).collection("logins");

  try {
    // 5. "ดึง" ประวัติ (logins) "ทั้งหมด" ของ User คนนี้
    const querySnapshot = await loginsCollectionRef.get();

    // 6. "ตรรกะ" (Logic) "นับวัน" (เหมือนใน "บทอัปเกรด" เป๊ะ!)
    const uniqueDayStrings = new Set<string>(); // "ตะกร้า" เก็บวันที่ไม่ซ้ำ

    querySnapshot.docs.forEach((doc) => {
      const data = doc.data();
      if (data.timestamp) {
        const jsDate = data.timestamp.toDate(); // 6.1 แปลงเป็น "Date"
        const dayString = jsDate.toISOString().split("T")[0]; // 6.2 แปลงเป็น "สตริง"
        uniqueDayStrings.add(dayString); // 6.3 "Set" จะเก็บ "วัน" ที่ไม่ซ้ำ
      }
    });

    // 7. "นับ" (ได้ "ตัวเลข" ที่เราต้องการแล้ว!)
    const totalUniqueDays = uniqueDayStrings.size;

    // 8. "ชี้" กลับไปที่ "เอกสาร" หลัก (users/User_A)
    const userDocRef = db.collection("users").doc(userId);

    // 9. "อัปเดต" (Update) "ตัวเลข" สรุป... กลับไปที่ "หน้าบ้าน"!
    await userDocRef.update({
      uniqueLoginDays: totalUniqueDays,
    });

    // 10. "ส่ง" Log (v2)
    logger.log(`Successfully updated uniqueLoginDays for ${userId} to ${totalUniqueDays}`);
    return; // v2 ไม่ต้อง return null

  } catch (err) {
    logger.error(`Failed to update uniqueLoginDays for ${userId}`, err);
    return;
  }
});