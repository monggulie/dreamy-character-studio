# Dreamy Character Studio

파스텔 Y2K, 귀여운 게임 UI, 말랑한 몬스터 캐릭터 감성을 섞어 만든 정적 웹 프로토타입입니다.  
사용자가 Body, Eyes, Mouth, Hair / Ears, Outfit, Accessories, Background, Dance를 고르며 캐릭터를 바로 꾸밀 수 있습니다.

## 포함한 것

- Header, 왼쪽 꾸미기 패널, 오른쪽 무대형 Preview Area
- CSS/SVG만으로 만든 말랑한 공룡/몬스터 캐릭터
- 몸 색상, 눈, 입, 귀/머리 장식, 의상, 액세서리, 배경, 춤 애니메이션 선택
- Random, Reset, Save Look 토스트 알림, 캐릭터 이름 입력
- 외부 이미지 없이 실행 가능한 `index.html`, `style.css`, `script.js` 구조
- 기본 상태 보정과 랜덤 선택 유효성을 확인하는 Node 내장 테스트

## 실행 방법

프로젝트 폴더에서 아래 명령을 사용하면 됩니다.

```bash
python3 -m http.server 4173
```

브라우저에서 `http://localhost:4173`를 열면 됩니다.

## 테스트

```bash
npm test
```

또는 패키지 매니저를 쓰지 않고 직접 실행해도 됩니다.

```bash
node --test ./tests/*.test.mjs
```

## 작업 가정

- 별도 빌드 도구 없이 브라우저에서 바로 열 수 있는 정적 웹으로 유지했습니다.
- 실제 저장 기능은 요청대로 토스트 알림으로 처리했습니다.
- 외부 이미지 대신 SVG 조각과 CSS shape로 캐릭터와 아이템을 표현했습니다.

## 다음에 확장하기 좋은 방향

- 완성 캐릭터를 PNG로 내보내기
- 저장 슬롯, 즐겨찾기, 프리셋 추천 기능 추가
- 모바일에서 인벤토리를 하단 시트형 UI로 확장
