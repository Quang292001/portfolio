import type { ProductStudy } from '../pages/ProductCaseStudy';

// Nội dung case study Mặt Bằng (PropTech), tóm tắt từ trang case study gốc mình làm trên Claude (artifact công khai).
const IMG = '/images/proptech';

export const proptech: ProductStudy = {
  eyebrow: 'CASE STUDY / UI/UX · PROPTECH · WEB + MOBILE',
  title: ['Mặt Bằng —', 'xem bố cục trước khi đi xem nhà.'],
  summary:
    'Ứng dụng web và mobile giúp người mua, người thuê ở Thủ Đức lọc căn hộ theo vị trí và khoảng cách đến ga metro, rồi xem mặt bằng có số đo ngay trên điện thoại. Mình làm một mình trọn luồng: nghiên cứu, user flow, design system, prototype bấm thử được, luồng tìm nhà bằng AI, landing page và trang bàn giao cho developer.',
  links: [{ label: 'Xem case study đầy đủ', href: 'https://claude.ai/artifact/3vYQ5bZZSccZJt7rEVA2kz', icon: 'arrow' }],
  hero: {
    src: `${IMG}/4-prototype.jpg`,
    w: 1424,
    h: 900,
    alt: 'Prototype Mặt Bằng chế độ web: chip lọc số phòng ngủ, gần ga metro, có ban công, thanh giá; tab Mặt bằng đang mở bản vẽ căn A2 có số đo từng phòng; danh sách căn hộ bên phải, căn 3,20 tỷ đang được chọn',
  },
  status:
    'Dự án tự khởi xướng để luyện UI/UX cho mảng PropTech, chưa phát hành. Mình chưa phỏng vấn người dùng thật, nên phần nghiên cứu là giả thuyết kèm kế hoạch kiểm chứng. Căn hộ, giá và vị trí là dữ liệu mẫu; luồng AI mô phỏng bằng quy tắc, chưa gọi mô hình thật.',
  metadata: [
    { label: 'VAI TRÒ', value: 'UI/UX Designer (một mình)' },
    { label: 'NỀN TẢNG', value: 'Web responsive · Mobile' },
    { label: 'PHẠM VI', value: 'Research → Prototype → Handoff' },
    { label: 'TRẠNG THÁI', value: 'Concept, chưa phát hành' },
  ],
  challenge: {
    eyebrow: '01 / NGHIÊN CỨU',
    heading: ['Người xem nhà thiếu hai thứ:', 'bố cục và khoảng cách.'],
    text: 'Từ việc tự dùng thử các ứng dụng đăng tin nhà đất phổ biến, mình đặt ba giả thuyết: ảnh đẹp chưa cho biết bố cục, nên người xem phải nhắn môi giới hỏi phòng rộng bao nhiêu; địa chỉ dạng chữ không trả lời nhanh được "cách ga metro bao xa"; và bộ lọc dạng form quá nặng trên điện thoại. Persona giả định: Linh, 29 tuổi, tìm căn 2 phòng ngủ đầu tiên, ngân sách 2,5–3 tỷ, đi làm bằng metro.',
    goalsTitle: 'Ba câu hỏi thiết kế trả lời',
    goals: [
      { n: '01', title: 'Gần ga không?', text: 'Bản đồ là trung tâm, có bộ lọc "gần ga metro ≤ 800 m".' },
      { n: '02', title: 'Phòng rộng bao nhiêu?', text: 'Mặt bằng 2D, chạm từng phòng để xem kích thước và diện tích.' },
      { n: '03', title: 'Nói một câu được không?', text: 'Gõ nhu cầu bằng một câu, AI đề xuất bộ lọc để người dùng xác nhận.' },
    ],
  },
  flow: {
    eyebrow: '02 / USER FLOW',
    heading: 'Từ "tìm nhà" đến "đặt lịch xem" trong sáu bước.',
    description: 'Hai bước mình dồn nhiều thời gian nhất là lọc và mở mặt bằng, vì đó là điểm khác biệt so với trang đăng tin thông thường.',
    image: {
      src: `${IMG}/2-flow.jpg`,
      w: 1424,
      h: 900,
      alt: 'Sơ đồ sáu bước từ mở app đến đặt lịch xem nhà, hai bước lọc và mở mặt bằng được viền xanh; bên dưới là bảng so sánh hai phương án bố cục: bản đồ là trung tâm và danh sách là trung tâm',
    },
    steps: [
      { n: '1', title: 'Mở app, thấy bản đồ khu vực', text: 'Ghim giá rút gọn theo tỷ, đọc được mà không cần phóng to.' },
      { n: '2', title: 'Lọc hoặc gõ một câu', text: 'Chip số phòng ngủ, gần metro, ban công và thanh giá; hoặc mô tả nhu cầu bằng lời.' },
      { n: '3', title: 'Chọn ghim, mở mặt bằng', text: 'Ghim và thẻ căn hộ đồng bộ hai chiều; chạm từng phòng để xem số đo.' },
      { n: '4', title: 'So sánh và đặt lịch', text: 'Danh sách luôn hiện song song để so sánh; đặt lịch xem chỉ với 3 thông tin.' },
    ],
  },
  decisions: {
    eyebrow: '03 / QUYẾT ĐỊNH THIẾT KẾ',
    heading: 'Mỗi lựa chọn đều có phương án bị loại.',
    items: [
      {
        eyebrow: '01 / BỐ CỤC',
        title: 'Bản đồ là trung tâm, danh sách đi kèm',
        text: 'Mình so hai phương án: bản đồ làm trung tâm trả lời ngay "gần ga không", danh sách làm trung tâm thì so sánh tốt hơn nhưng mất bối cảnh vị trí. Chọn bản đồ, và giữ danh sách luôn hiện song song để bù phần so sánh.',
      },
      {
        eyebrow: '02 / PHẠM VI MVP',
        title: 'Mặt bằng 2D thay vì 3D hay LiDAR',
        text: 'Bản vẽ 2D có sẵn từ chủ đầu tư, tải nhanh trên mạng di động và đủ trả lời "phòng ngủ rộng bao nhiêu". Quét LiDAR dựng 3D để sau, khi đã chứng minh người dùng thật sự mở mặt bằng.',
      },
      {
        eyebrow: '03 / THAO TÁC CHẠM',
        title: 'Chạm từng phòng, không pinch-zoom',
        text: 'Phóng to bằng hai ngón thì ngón tay che mất số đo. Mỗi phòng là một vùng chạm tối thiểu 44 px; số đo dùng font đơn cách để các cột thẳng hàng.',
      },
      {
        eyebrow: '04 / AI',
        title: 'AI chỉ đề xuất, người dùng quyết định',
        text: 'Câu nhập vào được tách thành các chip điều kiện bấm để bỏ, kèm số căn khớp trước khi áp dụng để tránh kết quả rỗng, và có nút hoàn tác. Câu không hiểu được thì nói rõ, không đoán bừa.',
      },
    ],
  },
  gallery: {
    eyebrow: '04 / HỆ THỐNG & BÀN GIAO',
    heading: 'Một bộ token, hai kiểu bố cục, và spec đủ để code.',
    description:
      'Cùng token và component cho web và mobile, có chế độ sáng và tối. Xanh bản vẽ chỉ dành cho hành động, cam chỉ dành cho thứ đang được chọn trên bản đồ: hai màu không bao giờ làm cùng một việc.',
    images: [
      { src: `${IMG}/3-system.jpg`, w: 1424, h: 900, alt: 'Design system: bảy màu có tên token, thang chữ Be Vietnam Pro từ 32/800 đến 14/400 kèm chữ đơn cách cho số đo, lưới khoảng cách 4 px' },
      { src: `${IMG}/5-ai.jpg`, w: 1424, h: 900, alt: 'Luồng AI: ô nhập câu "căn 2PN dưới 3 tỷ gần metro có ban công", bốn chip điều kiện bấm để bỏ, "2 căn khớp" và nút áp dụng; bên phải là năm bước agent làm, hiển thị cho người dùng' },
      { src: `${IMG}/6-landing.jpg`, w: 1424, h: 900, alt: 'Landing page đặt lịch xem nhà: tiêu đề nêu lợi ích, biểu mẫu 3 trường với nút "Đặt lịch xem nhà", ba cam kết có con số, và sáu lý do thiết kế đánh số bên phải' },
      { src: `${IMG}/7-handoff.jpg`, w: 1424, h: 900, alt: 'Trang bàn giao cho developer: quy tắc bố cục theo điểm ngắt 760 px và danh sách các trạng thái cần xử lý' },
    ],
  },
  implementation: {
    eyebrow: '05 / BÀN GIAO CHO DEVELOPER',
    heading: 'Spec đủ để làm mà không cần hỏi lại.',
    description:
      'Phần cuối case study là trang bàn giao: quy tắc bố cục, mọi trạng thái cần xử lý và ticket chia theo sprint, mỗi ticket có tiêu chí hoàn thành.',
    path: 'Ticket theo sprint',
    tree: ['PT-101  Bản đồ và ghim giá             S1', 'PT-102  Lọc phòng ngủ, giá, ban công   S1', 'PT-103  Mặt bằng, chạm từng phòng      S2', 'PT-104  Lọc theo khoảng cách đến ga    S2', 'PT-105  Đề xuất bộ lọc bằng câu nói    S3', 'PT-106  Landing page và đặt lịch       S3'],
    stack: ['User flow', 'Design system', 'Prototype', 'Landing page', 'Handoff'],
    priorities: [
      {
        title: 'Quy tắc bố cục rõ con số',
        text: 'Dưới 760 px một cột, danh sách nằm dưới bản đồ; từ 760 px hai cột với danh sách rộng 300 px. Vùng chạm 44×44 px, lưới 4 px, mặt bằng cố định 34 px/m ở mức xem chuẩn.',
      },
      {
        title: 'Mọi trạng thái đều được viết ra',
        text: 'Rỗng thì gợi ý nới giá hoặc bỏ điều kiện; đang tải dùng khung xương thay cho spinner; mất mạng thì giữ danh sách đã tải và có nút Thử lại; ghim và phòng đều chọn được bằng bàn phím.',
      },
      {
        title: 'Đo được thì mới biết đúng',
        text: 'Kế hoạch kiểm chứng: 5 buổi phỏng vấn, 5 buổi usability test với 3 nhiệm vụ. Theo dõi thời gian đến lần đầu mở mặt bằng, tỷ lệ mở mặt bằng trên lượt xem tin và tỷ lệ để lại thông tin.',
      },
    ],
    next: {
      title: 'Hạn chế và bước tiếp theo.',
      text: 'Mọi kết luận hiện là giả thuyết. Bước tiếp theo là chạy 5 buổi phỏng vấn và 5 buổi usability test trên chính prototype này, rồi cập nhật lại case study bằng kết quả thật, kể cả những chỗ giả thuyết sai.',
    },
  },
};
