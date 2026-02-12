# **\[TRD\] Magic Fortune English 기술 요구사항 정의서**

**버전:** 2.0 (인트로 간소화 및 캐릭터 렌더링 최적화)

## **1\. 화면 전환 및 캐릭터 렌더링 로직 (Rendering Logic)**

### **1.1 홈 화면 (HomeView)**

* **경량화:** 홈 화면에서는 Lottie 라이브러리 및 캐릭터 관련 JSON 파일을 로드하거나 재생하지 않음.  
* **상태 관리:** selectedMode 값만 관리하여 Start 버튼의 활성화 여부 결정.

### **1.2 활동 화면 진입 및 캐릭터 마운트**

* **지연 로딩(Lazy Loading):** 캐릭터 애니메이션 자산(Lottie JSON)은 활동 화면 진입 시점에 로드하여 초기 로딩 속도 최적화.  
* **동기화 로직:** 활동 화면이 마운트된 직후 캐릭터의 GREETING 세그먼트 재생과 동시에 TTS 가이드 시작.

## **2\. 애니메이션 전략**

### **2.1 Framer Motion (UI 인터랙션)**

* **홈 화면:** 활동 선택 버튼 클릭 시 scale: 1.1, border: '4px solid yellow' 등 단순 UI 피드백에 집중.  
* **활동 화면:** 캐릭터가 등장할 때 initial={{ scale: 0 }}, animate={{ scale: 1 }} 효과를 주어 마법 같은 등장을 연출.

### **2.2 Lottie (캐릭터 애니메이션)**

* **활성화 시점:** HomeView에서 ActivityView로 경로가 변경된 후에만 LottiePlayer 활성화.  
* **성능 관리:** 홈 화면에서는 캐릭터 자산을 메모리에서 해제하여 태블릿 성능 유지.

## **3\. 외부 API 연동**

* **오디오 연동:** 캐릭터가 등장한 이후부터 /api/audio/speech를 통해 캐릭터 보이스 출력.

**작성자:** Polaris Labs Technical Architect