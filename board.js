/* 페이지: 보드(index.html)   만든 사람: 이름(GitHub 아이디)
	 맡은 기능: 필수 1 실시간 목록, 2 요청을 바꾸는 검색, 3 정렬 2가지, 5 찜과 찜 모두 지우기
	 수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
	 생성형 AI 사용 기록: 없음 / 있으면 README.md의 생성형 AI 사용 내역에 */

let movies = [];
const liked = loadLiked();

// board.js : 상영 중 목록 불러오기(기본형)
async function loadNowPlaying() {
	const board = document.getElementById("board");
	setState(board, "loading", "영화 목록을 불러오는 중입니다.");
	try {
		const data = await fetchJSON(tmdbUrl("movie/now_playing", { region: "KR" }));
		setState(board, "done", "");
		movies = data.results.map(toMovie);
		refresh();
	} catch (err) {
		setState(board, "error", "목록을 불러오지 못했습니다(" + err.message + ")");
	}
}
loadNowPlaying();


/** loadSearch: keyword: 검색어 => null, search/movie로 다시 불러와 movies 변경 */
async function loadSearch(keyword) {
	const board = document.getElementById("board");
	setState(board, "loading", "검색 결과를 불러오는 중입니다...");
	try {
		const data = await fetchJSON(tmdbUrl("search/movie", { query: keyword }));
		setState(board, "done", "");
		movies = data.results.map(toMovie);
		refresh();
	} catch (err) {
		setState(board, "error", "검색 결과를 불러오지 못했습니다(" + err.message+ ")");
	}
}


/** renderCards: list: 영화 => null, 화면에 카드 그림 */
function renderCards(list) {
	const board = document.querySelector(".board");
	board.innerHTML = "";
	for (const m of list) {
		const card = document.createElement("article");

		card.className = "card";

		card.setAttribute("data-type", m.type);
		card.setAttribute("data-id", m.id);

		let poster = `<img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${escapeHTML(m.title)} 포스터">`;
		if (m.poster === null) {
			card.classList.add("no-poster");
			poster = `<div class="poster-fallback">${escapeHTML(m.title[0])}</div>`;
		}

		if (8 <= m.rating) {
			card.classList.add("hot");
		}

		let heart = "like";
		if (liked.includes(m.id)) {
			heart += " liked";
		}

		let rating = "평점 없음";
		if (0 < m.rating) {
			rating = m.rating.toFixed(1);
		}

		card.innerHTML = `
		${poster}
		<span class="badge">${rating}</span>
		<div class="info">
			<h2>${escapeHTML(m.title)}</h2>
			<p class="year">${m.year || "개봉일 미정"}</p>
			<button class="${heart}" type="button">❤︎</button>
		</div>
		`;

		board.appendChild(card);
	}

	document.getElementById("count").textContent = list.length + "편";
	document.getElementById("likeCount").textContent = liked.length;

	if (list.length === 0) {
		setState(board, "empty", "조건에 맞는 영화가 없습니다.");
	}
}


function getView() {
	const key = document.getElementById("sort").value;
	return sortBy(movies, key, key !== "title");
}


function refresh() {
	renderCards(getView());
}


/** sortBy : list, key, descending => sorted array */
function sortBy(list, key, desc) {
	const sign = desc ? -1 : 1;

	return [...list].sort(function(a, b) {
		if (typeof a[key] === "string") {
			return a[key].localeCompare(b[key]) * sign;
		} else {
			return (a[key] - b[key]) * sign;
		}
	});
}


document.getElementById("sort").addEventListener("change", refresh);

document.getElementById("q").addEventListener("keydown", (e) => {
	if (e.key !== "Enter") return;

	const keyword = e.target.value.trim();
	if (keyword === "") {
		loadNowPlaying();
	} else {
		loadSearch(keyword);
	}
});

document.querySelector(".board").addEventListener("click", (e) => {
	const card = e.target.closest(".card");
	if (!card) return;

	const id = Number(card.getAttribute("data-id"));
	if (e.target.closest(".like")) {
		const i = liked.indexOf(id);
		if (i === -1) {
			liked.push(id);
		} else {
			liked.splice(i, 1);
		}
		saveLiked(liked);
		refresh();

		return;
	}
	location.href = "detail.html?id=" + id;
})

document.getElementById("clearLiked").addEventListener("click", () => {
	liked.splice(0, liked.length);
	saveLiked(liked);
	refresh();
})
