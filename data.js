// =====================================================
// DỮ LIỆU TỪ VỰNG
// Đây là một MẢNG (danh sách) các chủ đề.
// Mỗi chủ đề là một OBJECT, bên trong có mảng "words".
// Muốn thêm từ: copy một dòng { word: ... } và sửa nội dung.
// =====================================================

const TOPICS = [
  {
    id: "family",
    name: "Family",
    vi: "Gia đình",
    icon: "👨‍👩‍👧",
    words: [
      { word: "mother", ipa: "/ˈmʌðər/", vi: "mẹ", ex: "My mother cooks dinner every evening.", exVi: "Mẹ tôi nấu bữa tối mỗi ngày." },
      { word: "father", ipa: "/ˈfɑːðər/", vi: "bố, ba", ex: "My father works in a bank.", exVi: "Bố tôi làm việc ở ngân hàng." },
      { word: "sister", ipa: "/ˈsɪstər/", vi: "chị gái, em gái", ex: "My sister is two years older than me.", exVi: "Chị tôi lớn hơn tôi hai tuổi." },
      { word: "brother", ipa: "/ˈbrʌðər/", vi: "anh trai, em trai", ex: "My little brother loves football.", exVi: "Em trai tôi rất thích bóng đá." },
      { word: "grandmother", ipa: "/ˈɡrænˌmʌðər/", vi: "bà", ex: "My grandmother tells great stories.", exVi: "Bà tôi kể chuyện rất hay." },
      { word: "grandfather", ipa: "/ˈɡrænˌfɑːðər/", vi: "ông", ex: "My grandfather walks in the park every morning.", exVi: "Ông tôi đi dạo trong công viên mỗi sáng." },
      { word: "aunt", ipa: "/ænt/", vi: "cô, dì, bác gái", ex: "My aunt lives in Da Nang.", exVi: "Dì tôi sống ở Đà Nẵng." },
      { word: "uncle", ipa: "/ˈʌŋkl/", vi: "chú, cậu, bác trai", ex: "My uncle gave me a new book.", exVi: "Chú tôi tặng tôi một cuốn sách mới." },
      { word: "cousin", ipa: "/ˈkʌzn/", vi: "anh chị em họ", ex: "I play games with my cousin at Tet.", exVi: "Tôi chơi game với em họ vào dịp Tết." },
      { word: "parents", ipa: "/ˈperənts/", vi: "bố mẹ", ex: "My parents are very kind.", exVi: "Bố mẹ tôi rất tốt bụng." },
    ],
  },
  {
    id: "food",
    name: "Food",
    vi: "Đồ ăn",
    icon: "🍜",
    words: [
      { word: "rice", ipa: "/raɪs/", vi: "cơm, gạo", ex: "We eat rice every day.", exVi: "Chúng tôi ăn cơm mỗi ngày." },
      { word: "bread", ipa: "/bred/", vi: "bánh mì", ex: "I have bread and eggs for breakfast.", exVi: "Tôi ăn bánh mì và trứng vào bữa sáng." },
      { word: "noodles", ipa: "/ˈnuːdlz/", vi: "mì, sợi bún/phở", ex: "These noodles are very hot.", exVi: "Mì này nóng quá." },
      { word: "chicken", ipa: "/ˈtʃɪkɪn/", vi: "thịt gà, con gà", ex: "Fried chicken is my favorite food.", exVi: "Gà rán là món tôi thích nhất." },
      { word: "vegetable", ipa: "/ˈvedʒtəbl/", vi: "rau củ", ex: "You should eat more vegetables.", exVi: "Bạn nên ăn nhiều rau hơn." },
      { word: "fruit", ipa: "/fruːt/", vi: "trái cây", ex: "Mango is my favorite fruit.", exVi: "Xoài là loại trái cây tôi thích nhất." },
      { word: "breakfast", ipa: "/ˈbrekfəst/", vi: "bữa sáng", ex: "Don't skip breakfast.", exVi: "Đừng bỏ bữa sáng." },
      { word: "delicious", ipa: "/dɪˈlɪʃəs/", vi: "ngon", ex: "This soup is delicious!", exVi: "Món súp này ngon quá!" },
      { word: "spicy", ipa: "/ˈspaɪsi/", vi: "cay", ex: "Is this dish spicy?", exVi: "Món này có cay không?" },
      { word: "hungry", ipa: "/ˈhʌŋɡri/", vi: "đói", ex: "I'm hungry. Let's eat!", exVi: "Tôi đói rồi. Đi ăn thôi!" },
      { word: "thirsty", ipa: "/ˈθɝː.sti/", vi: "khát", ex: "I'm thirsty. Let's drink!", exVi: "Tôi đói rồi. Đi ăn thôi!" },
    ],
  },
  {
    id: "travel",
    name: "Travel",
    vi: "Du lịch",
    icon: "✈️",
    words: [
      { word: "airport", ipa: "/ˈerpɔːrt/", vi: "sân bay", ex: "We arrived at the airport early.", exVi: "Chúng tôi đến sân bay sớm." },
      { word: "ticket", ipa: "/ˈtɪkɪt/", vi: "vé", ex: "I bought a train ticket online.", exVi: "Tôi đã mua vé tàu trên mạng." },
      { word: "passport", ipa: "/ˈpæspɔːrt/", vi: "hộ chiếu", ex: "Don't forget your passport!", exVi: "Đừng quên hộ chiếu nhé!" },
      { word: "luggage", ipa: "/ˈlʌɡɪdʒ/", vi: "hành lý", ex: "My luggage is too heavy.", exVi: "Hành lý của tôi nặng quá." },
      { word: "hotel", ipa: "/hoʊˈtel/", vi: "khách sạn", ex: "Our hotel is near the beach.", exVi: "Khách sạn của chúng tôi ở gần biển." },
      { word: "map", ipa: "/mæp/", vi: "bản đồ", ex: "Can you show me on the map?", exVi: "Bạn chỉ cho tôi trên bản đồ được không?" },
      { word: "beach", ipa: "/biːtʃ/", vi: "bãi biển", ex: "Let's go to the beach this weekend.", exVi: "Cuối tuần này đi biển nhé." },
      { word: "journey", ipa: "/ˈdʒɜːrni/", vi: "chuyến đi, hành trình", ex: "The journey takes three hours.", exVi: "Chuyến đi mất ba tiếng." },
      { word: "destination", ipa: "/ˌdestɪˈneɪʃn/", vi: "điểm đến", ex: "Hoi An is a popular destination.", exVi: "Hội An là một điểm đến nổi tiếng." },
      { word: "souvenir", ipa: "/ˌsuːvəˈnɪr/", vi: "quà lưu niệm", ex: "I bought a souvenir for my friend.", exVi: "Tôi đã mua quà lưu niệm cho bạn tôi." },
    ],
  },
  {
    id: "work",
    name: "Work",
    vi: "Công việc",
    icon: "💼",
    words: [
      { word: "meeting", ipa: "/ˈmiːtɪŋ/", vi: "cuộc họp", ex: "The meeting starts at 9 a.m.", exVi: "Cuộc họp bắt đầu lúc 9 giờ sáng." },
      { word: "deadline", ipa: "/ˈdedlaɪn/", vi: "hạn chót", ex: "The deadline is next Friday.", exVi: "Hạn chót là thứ Sáu tuần sau." },
      { word: "colleague", ipa: "/ˈkɑːliːɡ/", vi: "đồng nghiệp", ex: "My colleagues are very friendly.", exVi: "Đồng nghiệp của tôi rất thân thiện." },
      { word: "manager", ipa: "/ˈmænɪdʒər/", vi: "quản lý", ex: "I need to talk to my manager.", exVi: "Tôi cần nói chuyện với quản lý." },
      { word: "salary", ipa: "/ˈsæləri/", vi: "lương", ex: "She got a higher salary this year.", exVi: "Năm nay cô ấy được tăng lương." },
      { word: "office", ipa: "/ˈɔːfɪs/", vi: "văn phòng", ex: "Our office is on the fifth floor.", exVi: "Văn phòng chúng tôi ở tầng năm." },
      { word: "report", ipa: "/rɪˈpɔːrt/", vi: "báo cáo", ex: "Please send me the report today.", exVi: "Vui lòng gửi tôi bản báo cáo trong hôm nay." },
      { word: "customer", ipa: "/ˈkʌstəmər/", vi: "khách hàng", ex: "The customer is always right.", exVi: "Khách hàng luôn luôn đúng." },
      { word: "schedule", ipa: "/ˈskedʒuːl/", vi: "lịch trình", ex: "Let me check my schedule.", exVi: "Để tôi xem lịch của mình." },
      { word: "interview", ipa: "/ˈɪntərvjuː/", vi: "phỏng vấn", ex: "I have a job interview tomorrow.", exVi: "Ngày mai tôi có buổi phỏng vấn xin việc." },
    ],
  },
];
