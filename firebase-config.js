/* KOMATI DEV — cấu hình Firebase (project komati-dev, RIÊNG với bản chính).
 * Project komati-dev đã tạo trên Firebase Console 30/11/2026:
 * Firestore asia-southeast1 (Spark), Authentication Email/Password,
 * rules chỉ cho tài khoản đã đăng nhập, web app komati-dev-web.
 * KHÔNG dùng config của project komati (bản chính) — 2 bản phải khác
 * database, nếu không dữ liệu thử sẽ lẫn vào dữ liệu bán thật.
 * Bản dev không dùng thông báo đẩy (không có Cloud Function + Scheduler).
 */
var KOMATI_FIREBASE_CONFIG = {
  apiKey: "AIzaSyAI5araM5sB2ueci0L2YDnUzfpLF0sBHYM",
  authDomain: "komati-dev.firebaseapp.com",
  projectId: "komati-dev",
  storageBucket: "komati-dev.firebasestorage.app",
  messagingSenderId: "760358640513",
  appId: "1:760358640513:web:6ebc17113a83f14deb6680",
};
// Bản dev không dùng Web Push.
var FCM_VAPID_KEY = "CHƯA CÓ — bản dev không dùng thông báo đẩy";
