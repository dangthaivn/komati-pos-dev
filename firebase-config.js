/* KOMATI DEV — cấu hình Firebase (project komati-dev, RIÊNG với bản chính).
 * Project đã tạo trên Firebase Console: Firestore asia-southeast1,
 * Authentication Email/Password, rules chỉ cho tài khoản đã đăng nhập.
 * Dán firebaseConfig của project komati-dev vào đây (thay các PASTE_*).
 * KHÔNG dùng config của project komati (bản chính) — 2 bản phải khác
 * database, nếu không dữ liệu thử sẽ lẫn vào dữ liệu bán thật.
 * Bản dev không dùng thông báo đẩy (không có Cloud Function + Scheduler).
 */
var KOMATI_FIREBASE_CONFIG = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID",
};
// Bản dev không dùng Web Push.
var FCM_VAPID_KEY = "CHƯA CÓ — bản dev không dùng thông báo đẩy";
