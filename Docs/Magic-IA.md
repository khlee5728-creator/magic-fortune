# **\[IA\] Magic Fortune English 정보 구조도 (Information Architecture)**

**버전:** 2.0 (홈 화면 간소화 및 캐릭터 레이어 분리)

## **1\. 사이트 맵 (Site Map)**

* **Main Home (인트로)**  
  * **Activity Selector**: 포춘 쿠키 / 타로 카드 (단순 버튼 UI)  
  * **Start Button**: 활동 진입 버튼 (선택 시 활성화)  
  * *(캐릭터 미등장)*  
* **Fortune Activity Screen**  
  * **Fortune Teller**: 활동 시작과 함께 등장 (인사 및 가이드)  
  * 5개 쿠키 나열 \-\> 1개 선택 \-\> 결과 확인  
* **Tarot Activity Screen**  
  * **Fortune Teller**: 활동 시작과 함께 등장 (인사 및 가이드)  
  * 카드 셔플 \-\> 3장 선택 \-\> 슬롯 배치 \-\> 순차 공개

## **2\. 컴포넌트 계층 구조 (Component Hierarchy)**

* **App (Root)**  
  * **Views (Router)**  
    * **HomeView (인트로)**  
      * ModeSelector: 포춘/타로 버튼 (캐릭터 자산 포함 안 함)  
      * StartButton: 진입 제어  
    * **ActivityLayout (활동 공통 레이아웃)**  
      * **CharacterLayer**: LottiePlayer (활동 진입 후 마운트 및 애니메이션 시작)  
      * **NavigationArea**: 홈으로 가기 버튼  
      * **ActivityContent (Router Outlet)**  
        * FortuneView: 쿠키 선택 및 깨짐 로직  
        * TarotView: 타로 셔플 및 시제 리딩 로직

## **3\. 사용자 흐름 (Detailed Flow)**

1. **진입:** 인트로 홈 화면에서 '포춘 쿠키' 또는 '타로 카드' 버튼 중 하나를 클릭. (Start 버튼 활성화)  
2. **활동 시작:** **Start 버튼**을 클릭.  
3. **캐릭터 등장:** 활동 화면으로 전환되자마자 점술가 캐릭터가 나타나 대사를 출력하며 학습 안내 시작.  
4. **포춘 쿠키/타로 카드:** 캐릭터의 가이드를 따라 각 활동의 학습 단계 수행.

## **4\. 인터랙션 패턴**

* **Start 버튼:** 선택 전 비활성화(Grayscale), 선택 후 테마 컬러 적용 및 Pulsing 효과.  
* **화면 전환:** Start 클릭 시 화면이 페이드 아웃 된 후, 활동 화면에서 캐릭터가 '뿅' 하고 나타나는 효과(Scale Up) 적용.