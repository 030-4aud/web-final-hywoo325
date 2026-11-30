/* 페이지: 플러스원(pages/내아이디/index.html)   만든 사람: 이름(GitHub 아이디)
   맡은 기능: 플러스원 페이지(쓰는 API: API 이름, 키 이름)
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 없음 / 있으면 내 사이트 README.md의 생성형 AI 사용 내역에 */

// app.js : 키가 필요한 API를 불러와 결과 칸에 넣기(4단계). 주석을 따라 여러분이 채웁니다
async function loadPlusOne() {
	const result = document.getElementById("result");
	const key = getKey("DATA_GO_KR_KEY");   // 내 폴더 keys.js의 키(내 API의 키 이름으로 바꿈. 대문자와 밑줄, _KEY로 끝냄)
	if (key === "") {
		setState(result, "error", "이 폴더의 keys.js에 DATA_GO_KR_KEY가 없습니다");
		return;
	}
	setState(result, "loading", "불러오는 중입니다.");
	try {
		const id = getParam("id");
		if (!id) {
			loadThing(result, key);
		} else {
			loadDetail(result, key, id);
		}

		// 1. 주소 조립: 키는 위의 key를 넣고(공공데이터포털은 Encoding 키 그대로), 입력값은 encodeURIComponent로 감쌉니다.
		//    예(공공데이터포털 TourAPI 대전 관광지, 요청 값은 활용가이드 최신판에서 확인):
		//    const url = "https://apis.data.go.kr/B551011/KorService2/areaBasedList2?serviceKey=" + key +
		//      "&MobileOS=ETC&MobileApp=Web&_type=json&numOfRows=10&pageNo=1&areaCode=3";
		// 2. 불러오기: const data = await fetchJSON(url);  (XML만 주는 API는 fetchXML(url, "item"))
		// 3. 응답 경로 찾기: console.log(data)로 펼쳐 보며 화면에 쓸 값의 경로를 찾습니다(예: data.response.body.items.item).
		// 4. 화면에 넣기: setState(result, "done", "") 뒤 값을 result에 넣습니다(HTML로 넣을 때는 escapeHTML).
		//    0건이면 setState(result, "empty", "찾은 결과가 없습니다.")
	} catch (err) {
		setState(result, "error", "불러오지 못했습니다(" + err.message + ")");
	}
}


// 기본 페이지 불러오기
async function loadThing(result, key) {
	const url = "https://apis.data.go.kr/B551011/KorService2/areaBasedList2?serviceKey=" + key +
	"&numOfRows=10&pageNo=1&MobileOS=ETC&MobileApp=VisitDaejeon&_type=json&arrange=A&contentTypeId=12&lDongRegnCd=30"
	const data = await fetchJSON(url);
	console.log(data);
	if (data.response.body.items.item.length === 0) {
		setState(result, "empty", "관광 명소가 없습니다.");
		return;
	}
	result.classList.add("thing");
	setState(result, "done", "")

	for (let item of data.response.body.items.item) {
		let card = document.createElement("section");
		card.className = "card";
		card.innerHTML = `
		<div class="thumbnail-holder">
			<a href="./index.html?id=${item.contentid}">
				<img class="thumbnail" src="${item.firstimage}" alt="${escapeHTML(item.title)} 사진">
			</a>
		</div>
		<div class="info">
			<h2>${escapeHTML(item.title)}</h2>
			<p>${escapeHTML(item.addr1)}</p>
		</div>
		`
		result.appendChild(card);
	}
}


// 상세 페이지 불러오기
async function loadDetail(result, key, id) {
	const url = "https://apis.data.go.kr/B551011/KorService2/detailCommon2?serviceKey=" + key +
	"&MobileOS=ETC&MobileApp=VisitDaejeon&_type=json&contentId=" + id + "&numOfRows=10&pageNo=1"
	const data = await fetchJSON(url);
	console.log(data);
	if (data.response.body.items.item.length === 0) {
		setState(result, "empty", "해당 관광 명소를 찾을 수 없습니다.");
		return;
	}
	setState(result, "done", "")

	const item = data.response.body.items.item[0];
	let page = document.createElement("section");
	page.className = "detail";
	page.innerHTML = `
	<section class="detail">
		<img class="thumbnail" src="${item.firstimage}" alt="${escapeHTML(item.title)} 사진">
		<div class="detail-head">
			<div>
				<h2>${escapeHTML(item.title)}</h2>
				<p>${escapeHTML(item.addr1)}</p>
			</div>
			<button type="button" class="homepage">홈페이지 방문</button>
		</div>
		<hr>
        <p class="bonmun">${escapeHTML(item.overview).replaceAll(". ", ".<br><br>")}</p>
		<button type="button" class="back">뒤로</button>
	</section>
	`
	result.appendChild(page);
	const btn = page.querySelector(".homepage")
	if (!item.homepage) {
		btn.hidden = true
	} else {
		btn.addEventListener("click", () => {
			// 새 창에서 열기: https://hianna.tistory.com/478
			window.open(item.homepage)
		})
	}
	page.querySelector(".back").addEventListener("click", () => {
		location.href = "./index.html";
	})
}


loadPlusOne();