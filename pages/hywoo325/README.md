# 페이지 이름

- 한 줄 소개 : 휴식이 필요한 이들에게 대전의 관광 명소를 소개
- 만든 사람 : hywoo325

## 쓰는 API

| API 이름 | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 발급처와 승인 시간 |
|---|---|---|---|---|
| 관광명소 서비스 | 한국관광공사 | https://apis.data.go.kr/B551011/KorService2/areaBasedList2?serviceKey=KEY | DATA_GO_KR_KEY | data.go.kr / 즉시 |

## 가져가는 법(받는 사람이 할 일)

1. 이 PR의 Files changed를 확인하고 리뷰 코멘트를 남긴 뒤 Merge합니다.
1. 내 config.js의 PAGES에 한 줄을 더합니다:<br>`{ id: "만든사람아이디", name: "페이지 이름" }`,
1. 키는 이 폴더의 keys.js(만든 사람의 키)에 있어 따로 할 일이 없습니다.

## 출처

- API 제공: 한국관광공사
- 이용 조건: 자유 이용
- 이미지 출처: 한국관광공사
