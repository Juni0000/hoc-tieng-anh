// =====================================================
// 1. LƯU TRỮ: localStorage, cuốn sổ nhỏ trong trình duyệt
// localStorage chỉ lưu được CHỮ, nên ta dùng JSON để đổi
// object/mảng thành chữ khi ghi, và đổi ngược lại khi đọc.
// =====================================================
const KHOA_THUOC = "learnEnglish.known";   // tên "trang sổ" lưu các từ đã thuộc
const KHOA_AN_DICH = "learnEnglish.hideVi"; // tên "trang sổ" lưu lựa chọn ẩn bản dịch

function docSo(khoa, macDinh) {
  try {
    const giaTri = localStorage.getItem(khoa);
    return giaTri === null ? macDinh : JSON.parse(giaTri);
  } catch {
    return macDinh; // trình duyệt chặn lưu trữ (ví dụ chế độ ẩn danh) thì dùng giá trị mặc định
  }
}

function ghiSo(khoa, giaTri) {
  try {
    localStorage.setItem(khoa, JSON.stringify(giaTri));
  } catch {
    // không lưu được thì thôi, app vẫn chạy bình thường
  }
}

// daThuoc có dạng: { family: ["mother", "father"], food: ["rice"] }
let daThuoc = docSo(KHOA_THUOC, {});

function tuDaThuoc(chuDeId) {
  return daThuoc[chuDeId] || [];
}

function laDaThuoc(chuDeId, tu) {
  return tuDaThuoc(chuDeId).includes(tu);
}

function danhDau(chuDeId, tu, thuoc) {
  const ds = tuDaThuoc(chuDeId).filter((t) => t !== tu); // bỏ từ này ra trước
  if (thuoc) ds.push(tu);                                // nếu "đã thuộc" thì thêm lại
  daThuoc[chuDeId] = ds;
  ghiSo(KHOA_THUOC, daThuoc);
}

// =====================================================
// 2. NÚT ẨN/HIỆN BẢN DỊCH TIẾNG VIỆT
// =====================================================
const nutDich = document.getElementById("nut-dich");
const chuNutDich = document.getElementById("chu-nut-dich");
let anDich = docSo(KHOA_AN_DICH, false);

function apDungDich() {
  document.body.classList.toggle("an-dich", anDich); // CSS sẽ ẩn mọi phần có class "vi"
  chuNutDich.textContent = anDich ? "Show Vietnamese" : "Hide Vietnamese";
  nutDich.setAttribute("aria-pressed", String(!anDich));
}

nutDich.addEventListener("click", () => {
  anDich = !anDich;            // đảo ngược: đang ẩn thì hiện, đang hiện thì ẩn
  ghiSo(KHOA_AN_DICH, anDich);
  apDungDich();
});

apDungDich();

// =====================================================
// 3. PHÁT ÂM: dùng giọng đọc có sẵn trong trình duyệt
// =====================================================
function docTo(van) {
  if (!("speechSynthesis" in window)) return; // trình duyệt quá cũ thì bỏ qua
  speechSynthesis.cancel();                   // dừng câu đang đọc dở (nếu có)
  const cau = new SpeechSynthesisUtterance(van);
  cau.lang = "en-US";
  cau.rate = 0.9; // đọc chậm hơn một chút cho dễ nghe
  const giong = speechSynthesis.getVoices().find((g) => g.lang === "en-US");
  if (giong) cau.voice = giong;
  speechSynthesis.speak(cau);
}

// =====================================================
// 4. ĐIỀU HƯỚNG: đọc phần sau dấu # trên thanh địa chỉ
//    #/vocabulary        → danh sách chủ đề
//    #/vocabulary/food   → học flashcard chủ đề Food
//    #/writing ...       → trang "Coming soon"
// =====================================================
const app = document.getElementById("app");
let hoc = null; // trạng thái đang học: { chuDe, viTri, daLat }

const SAP_CO = {
  writing: {
    icon: "✍️", name: "Writing", vi: "Viết",
    desc: "Learn how to write a good paragraph, then practice with your own writing.",
    descVi: "Học cách viết một đoạn văn hay, rồi luyện viết bài của riêng bạn.",
  },
  reading: {
    icon: "📖", name: "Reading", vi: "Đọc hiểu",
    desc: "Read short stories and answer questions to check your understanding.",
    descVi: "Đọc truyện ngắn và trả lời câu hỏi để kiểm tra mức độ hiểu bài.",
  },
  speaking: {
    icon: "🎤", name: "Speaking", vi: "Nói",
    desc: "Read sentences out loud and get instant feedback on your pronunciation.",
    descVi: "Đọc to các câu mẫu và nhận phản hồi ngay về cách phát âm.",
  },
};

function dieuHuong() {
  const phan = location.hash.replace(/^#\/?/, "").split("/"); // "#/vocabulary/food" → ["vocabulary", "food"]
  const trang = phan[0] || "vocabulary";

  // tô màu mục menu đang mở
  document.querySelectorAll(".menu a").forEach((a) => {
    a.classList.toggle("dang-mo", a.dataset.route === trang);
  });

  if (trang === "vocabulary" && phan[1]) {
    veHoc(phan[1]);
  } else if (SAP_CO[trang]) {
    hoc = null;
    veSapCo(trang);
  } else {
    hoc = null;
    veChuDe();
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", dieuHuong);

// =====================================================
// 5. VẼ TRANG DANH SÁCH CHỦ ĐỀ
// =====================================================
function veChuDe() {
  const danhSachThe = TOPICS.map((chuDe) => {
    const so = tuDaThuoc(chuDe.id).length;
    const tong = chuDe.words.length;
    const phanTram = Math.round((so / tong) * 100);
    return `
      <a class="the-chu-de" href="#/vocabulary/${chuDe.id}">
        <div class="icon">${chuDe.icon}</div>
        <h2>${chuDe.name}</h2>
        <div class="vi">${chuDe.vi}</div>
        <div class="tien-do-chu">${so}/${tong} words learned <span class="vi">· đã thuộc</span></div>
        <div class="thanh"><div style="width: ${phanTram}%"></div></div>
      </a>`;
  }).join("");

  app.innerHTML = `
    <div class="tieu-de">
      <h1>Vocabulary by topic</h1>
      <p class="vi">Từ vựng theo chủ đề. Chọn một chủ đề để học bằng flashcard.</p>
    </div>
    <div class="luoi-chu-de">${danhSachThe}</div>`;
}

// =====================================================
// 6. VẼ TRANG HỌC FLASHCARD
// =====================================================
function veHoc(chuDeId) {
  const chuDe = TOPICS.find((c) => c.id === chuDeId);
  if (!chuDe) {
    location.hash = "#/vocabulary"; // chủ đề không tồn tại thì quay về danh sách
    return;
  }
  if (!hoc || hoc.chuDe.id !== chuDeId) {
    hoc = { chuDe: chuDe, viTri: 0, daLat: false };
  }
  veThe();
}

function veThe() {
  const { chuDe, viTri, daLat } = hoc;
  const tu = chuDe.words[viTri];
  const tong = chuDe.words.length;
  const so = tuDaThuoc(chuDe.id).length;
  const thuoc = laDaThuoc(chuDe.id, tu.word);

  app.innerHTML = `
    <div class="hoc">
      <a class="quay-lai" href="#/vocabulary">← All topics <span class="vi">· Tất cả chủ đề</span></a>
      <div class="tieu-de">
        <h1>${chuDe.icon} ${chuDe.name}</h1>
        <p class="vi">${chuDe.vi}</p>
      </div>

      ${so === tong ? `<div class="chuc-mung">🎉 You know all ${tong} words! <span class="vi">· Bạn đã thuộc hết ${tong} từ!</span></div>` : ""}

      <div class="dau-hoc">
        <span>Card ${viTri + 1} / ${tong}</span>
        <span>${so}/${tong} learned <span class="vi">· đã thuộc</span></span>
      </div>
      <div class="thanh"><div style="width: ${Math.round((so / tong) * 100)}%"></div></div>

      <div class="the-lat ${daLat ? "da-lat" : ""}" id="the" role="button" tabindex="0"
           aria-label="Flashcard ${tu.word}. Press to flip.">
        <div class="the-lat-trong">
          <div class="mat mat-truoc">
            ${thuoc ? `<span class="nhan thuoc">✓ Learned</span>` : ""}
            <div class="tu">${tu.word}</div>
            <div class="phien-am">${tu.ipa}</div>
            <button class="nut-loa" type="button" data-doc="${tu.word}">🔊 Listen</button>
            <div class="goi-y">Tap the card to see the meaning <span class="vi">· Chạm vào thẻ để xem nghĩa</span></div>
          </div>
          <div class="mat mat-sau">
            <div class="nghia">${tu.vi}</div>
            <div class="phien-am">${tu.word} ${tu.ipa}</div>
            <div class="vi-du">“${tu.ex}”</div>
            <div class="vi">${tu.exVi}</div>
            <button class="nut-loa" type="button" data-doc="${tu.ex}">🔊 Listen to the example</button>
          </div>
        </div>
      </div>

      <div class="dieu-khien">
        <button class="nut truoc" type="button" data-hanh-dong="truoc" aria-label="Previous card">←</button>
        <button class="nut chua" type="button" data-hanh-dong="chua">Still learning<small class="vi">Chưa thuộc</small></button>
        <button class="nut thuoc" type="button" data-hanh-dong="thuoc">I know it ✓<small class="vi">Đã thuộc</small></button>
        <button class="nut sau" type="button" data-hanh-dong="sau" aria-label="Next card">→</button>
      </div>

      <p class="phim-tat">
        <kbd>Space</kbd> flip · <kbd>←</kbd> <kbd>→</kbd> move · <kbd>1</kbd> still learning · <kbd>2</kbd> I know it
      </p>
      <button class="nut-chu" type="button" data-hanh-dong="reset">
        Reset this topic <span class="vi">· Học lại chủ đề này từ đầu</span>
      </button>
    </div>`;
}

// =====================================================
// 7. VẼ TRANG "COMING SOON"
// =====================================================
function veSapCo(trang) {
  const s = SAP_CO[trang];
  app.innerHTML = `
    <div class="tieu-de">
      <h1>${s.icon} ${s.name}</h1>
      <p class="vi">${s.vi}</p>
    </div>
    <div class="sap-co">
      <div class="icon">🚧</div>
      <h2>Coming soon</h2>
      <p class="vi">Sắp ra mắt</p>
      <p style="margin-top: 12px">${s.desc}</p>
      <p class="vi">${s.descVi}</p>
    </div>`;
}

// =====================================================
// 8. XỬ LÝ HÀNH ĐỘNG: lật thẻ, chuyển thẻ, đánh dấu
// =====================================================
function latThe() {
  hoc.daLat = !hoc.daLat;
  // chỉ đổi class (không vẽ lại cả trang) để thấy hiệu ứng lật
  document.getElementById("the").classList.toggle("da-lat", hoc.daLat);
}

function chuyenThe(buoc) {
  const tong = hoc.chuDe.words.length;
  hoc.viTri = (hoc.viTri + buoc + tong) % tong; // đi quá thẻ cuối thì quay về thẻ đầu
  hoc.daLat = false;
  veThe();
}

function xuLy(hanhDong) {
  if (!hoc) return;
  const chuDe = hoc.chuDe;

  if (hanhDong === "truoc") {
    chuyenThe(-1);
  } else if (hanhDong === "sau") {
    chuyenThe(1);
  } else if (hanhDong === "thuoc" || hanhDong === "chua") {
    danhDau(chuDe.id, chuDe.words[hoc.viTri].word, hanhDong === "thuoc");
    chuyenThe(1);
  } else if (hanhDong === "reset") {
    daThuoc[chuDe.id] = [];
    ghiSo(KHOA_THUOC, daThuoc);
    hoc.viTri = 0;
    hoc.daLat = false;
    veThe();
  }
}

// Một "người nghe" duy nhất cho mọi cú bấm trong vùng nội dung
app.addEventListener("click", (e) => {
  const nutLoa = e.target.closest("[data-doc]");
  if (nutLoa) {
    docTo(nutLoa.dataset.doc); // bấm loa thì chỉ đọc, không lật thẻ
    return;
  }
  const nut = e.target.closest("[data-hanh-dong]");
  if (nut) {
    xuLy(nut.dataset.hanhDong);
    return;
  }
  if (e.target.closest("#the")) latThe();
});

// Phím tắt khi học trên máy tính
document.addEventListener("keydown", (e) => {
  if (!hoc || !document.getElementById("the")) return;
  const dangONut = e.target.closest && e.target.closest("button, a");
  if ((e.key === " " || e.key === "Enter") && dangONut) return; // để nút tự xử lý

  if (e.key === " " || e.key === "Enter") {
    e.preventDefault(); // không cho trang cuộn xuống khi nhấn Space
    latThe();
  } else if (e.key === "ArrowRight") {
    chuyenThe(1);
  } else if (e.key === "ArrowLeft") {
    chuyenThe(-1);
  } else if (e.key === "1") {
    xuLy("chua");
  } else if (e.key === "2") {
    xuLy("thuoc");
  }
});

// =====================================================
// 9. KHỞI ĐỘNG: vẽ trang đầu tiên
// =====================================================
dieuHuong();
