// Firebase 콘솔 > 프로젝트 설정 > 일반 > 내 앱(웹 앱)에 나오는 firebaseConfig 값으로 바꾸세요.
// 이 값들은 공개되어도 괜찮은 식별자입니다. 데이터 보호는 database.rules.json의 규칙이 담당합니다.
// databaseURL은 Realtime Database를 만든 뒤 나오는 주소이며, 반드시 들어가야 합니다.
window.FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};
