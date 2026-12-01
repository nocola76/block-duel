# 블록 듀얼 (Block Duel)

방 코드만 맞추면 멀리 있는 친구와 실시간으로 대전하는 블록 쌓기 게임입니다.
GitHub Pages에서 페이지를 제공하고, 두 사람의 연결은 Firebase Realtime Database가 맡습니다.

- 같은 방 코드로 들어온 두 사람에게 같은 순서로 블록이 나옵니다.
- 두 줄 이상 지우면 상대 보드 아래에 방해줄이 올라갑니다(2줄→1, 3줄→2, 4줄→4).
- 받을 방해줄은 내가 줄을 지워서 상쇄할 수 있습니다.
- 상대가 창을 닫으면 자동으로 승리 처리됩니다.

## 1. Firebase 설정 (약 5분)

1. https://console.firebase.google.com 에서 **프로젝트 추가**를 누릅니다. Google 애널리틱스는 꺼도 됩니다.
2. 왼쪽 메뉴 **빌드 > Realtime Database > 데이터베이스 만들기**를 누릅니다.
   - 위치는 `asia-southeast1 (싱가포르)`를 추천합니다.
   - 보안 규칙은 **잠금 모드로 시작**을 고릅니다.
3. Realtime Database의 **규칙** 탭에 이 저장소의 `database.rules.json` 내용을 그대로 붙여 넣고 **게시**합니다.
4. **프로젝트 설정(톱니바퀴) > 일반 > 내 앱 > 웹(`</>`)** 에서 앱을 등록합니다. Hosting 체크는 필요 없습니다.
5. 화면에 나오는 `firebaseConfig` 값을 `firebase-config.js`에 옮겨 적습니다.
   - `databaseURL`이 보이지 않으면 Realtime Database 화면 위쪽의 주소(`https://...firebasedatabase.app`)를 넣으세요.

## 2. GitHub Pages에 올리기

1. https://github.com/new 에서 새 저장소를 만듭니다(예: `block-duel`, **Public**).
2. 이 폴더에서 아래 명령을 실행합니다(`<아이디>`는 본인 GitHub 아이디).

   ```powershell
   git add .
   git commit -m "블록 듀얼 첫 버전"
   git branch -M main
   git remote add origin https://github.com/<아이디>/block-duel.git
   git push -u origin main
   ```

3. 저장소 **Settings > Pages**에서 Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 정하고 저장합니다.
4. 1~2분 뒤 `https://<아이디>.github.io/block-duel/` 에서 게임이 열립니다.

## 3. 친구와 대전하기

1. **온라인 대전**을 누르고 닉네임과 방 코드를 정한 뒤 **입장**합니다.
2. **초대 링크 복사**를 눌러 친구에게 보냅니다. 링크를 열면 방 코드가 미리 채워져 있습니다.
3. 둘 다 **준비**를 누르면 시작합니다. 끝나면 다시 **준비**를 눌러 재대결합니다.

혼자 시험할 때는 브라우저 창 두 개로 같은 방에 들어가면 됩니다.

## 참고

- 로컬에서 시험하려면 파일을 더블클릭하지 말고 간단한 서버로 여세요: `npx serve .`
- 무료(Spark) 요금제로 충분합니다(동시 연결 100개, 월 다운로드 10GB).
- 규칙은 `rooms/<방코드>/players/<플레이어>` 아래의 작은 데이터만 허용합니다. 다만 로그인이 없어서 방 코드를 아는 사람은 누구나 들어올 수 있습니다. 방 코드를 예측하기 어렵게 정하세요.
