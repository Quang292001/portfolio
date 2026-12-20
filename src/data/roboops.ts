import type { ProductStudy } from '../pages/ProductCaseStudy';

// Nội dung case study RoboOps Console. Số liệu (5 Hz, 250 ms, 300 mẫu, IoU 0,7, ngưỡng cảnh báo...) lấy từ repo roboops-console.
export const roboops: ProductStudy = {
  eyebrow: 'CASE STUDY / FRONTEND REALTIME · TYPESCRIPT',
  title: ['RoboOps Console —', 'giám sát 8 robot, 40 tin mỗi giây.'],
  summary:
    'Bảng điều khiển web cho một đội robot trong kho hàng: số liệu trực tiếp, bản đồ kho, mô hình 3D, gửi lệnh từ xa, cảnh báo và công cụ gán nhãn dữ liệu huấn luyện. Mình làm để luyện đúng việc của frontend engineer ở một công ty robot: giao diện để theo dõi, điều khiển và chuẩn bị dữ liệu huấn luyện.',
  links: [
    { label: 'Live demo', href: 'https://roboops-console-five.vercel.app/', icon: 'arrow' },
    { label: 'Source code', href: 'https://github.com/Quang292001/roboops-console', icon: 'github' },
  ],
  video: {
    src: '/video/roboops.webm',
    caption: 'Quay màn hình 29 giây từ bản demo đang chạy: số liệu trực tiếp, biểu đồ và mô hình 3D, cảnh báo, rồi vẽ một khung gán nhãn.',
  },
  metrics: [
    { value: '~90%', label: 'lần vẽ lại được bớt: 40 tin/giây nhưng chỉ ~4 lần render/giây' },
    { value: '1,28 MB', label: 'thư viện 3D và MQTT chỉ tải khi cần, không tải lúc mở trang' },
    { value: '3 giây', label: 'robot im lặng quá 3 giây được báo mất kết nối' },
    { value: '31', label: 'test tự động (unit + component), chạy trên CI mỗi lần push' },
  ],
  metricsNote:
    'Các con số đo từ code và cấu hình của dự án. Chưa có số liệu vận hành thật (thời gian xử lý sự cố, số robot) vì console chưa chạy với robot và người vận hành thật.',
  hero: {
    src: '/images/hero/roboops.jpg',
    w: 1280,
    h: 800,
    alt: 'Màn Đội robot của RoboOps Console: năm ô chỉ số (robot trực tuyến, đang làm việc, pin trung bình, cảnh báo mở, lưu lượng tin), bản đồ kho với vị trí từng robot, danh sách cảnh báo gần đây và bảng robot',
  },
  status:
    'Bản demo chạy bằng bộ mô phỏng ngay trong trình duyệt, không cần backend. Chạy trên máy bằng docker compose sẽ có MQTT broker và robot mô phỏng thật. Hình camera trong công cụ gán nhãn là ảnh tổng hợp. Mình dùng Claude Code khi làm, rồi tự đọc lại, chạy và kiểm thử code.',
  metadata: [
    { label: 'VAI TRÒ', value: 'Frontend · UI' },
    { label: 'DỰ ÁN', value: 'Cá nhân · luyện cho vị trí frontend robotics' },
    { label: 'CÔNG NGHỆ', value: 'React 19 · TypeScript · Zustand · Three.js · MQTT' },
    { label: 'KIỂM THỬ', value: '31 test (Vitest) · CI trên GitHub Actions' },
  ],
  challenge: {
    eyebrow: '01 / VẤN ĐỀ',
    heading: ['Dữ liệu chạy nhanh hơn', 'React kịp vẽ.'],
    text: 'Tám robot, mỗi con gửi số liệu 5 lần một giây, là 40 tin mỗi giây. Nếu mỗi tin làm React vẽ lại một lần, bốn biểu đồ trực tiếp sẽ giật và máy nóng lên. Bài toán của dự án là giữ giao diện mượt và dễ đọc trong khi dữ liệu không ngừng đổ về, và cho người vận hành biết đúng lúc khi có chuyện.',
    goalsTitle: 'Ba mục tiêu',
    goals: [
      { n: '01', title: 'Nhìn một lần là biết', text: 'Chỉ số, bản đồ và cảnh báo trên cùng một màn, robot có chuyện thì nổi lên ngay.' },
      { n: '02', title: 'Mượt dù dữ liệu dồn dập', text: 'Số lần vẽ lại không phụ thuộc số tin nhận được.' },
      { n: '03', title: 'Lệnh nguy hiểm phải chắc chắn', text: 'Dừng khẩn cấp luôn cần xác nhận, nút không hợp lệ thì bị khóa.' },
    ],
  },
  flow: {
    eyebrow: '02 / BỐN MÀN HÌNH',
    heading: 'Từ cả đội đến một robot, rồi đến dữ liệu dạy nó.',
    description: 'Thanh bên trái có bốn mục, xếp theo thứ tự người vận hành thường đi: nhìn tổng thể, soi một robot, xử lý cảnh báo, chuẩn bị dữ liệu.',
    image: {
      src: '/images/roboops/robot.jpg',
      w: 1440,
      h: 1000,
      alt: 'Màn Chi tiết robot: bốn biểu đồ trực tiếp (pin, nhiệt độ động cơ, tốc độ, CPU) có vạch ngưỡng, mô hình 3D cánh tay robot 6 trục và bảng lệnh tạm dừng, tiếp tục, về trạm sạc, dừng khẩn cấp',
    },
    steps: [
      { n: '1', title: 'Đội robot', text: 'Năm ô chỉ số, bản đồ kho vẽ bằng SVG với vị trí từng robot, cảnh báo gần đây và bảng robot có pin, nhiệt độ, nhiệm vụ.' },
      { n: '2', title: 'Chi tiết robot', text: 'Bốn biểu đồ trực tiếp trong cửa sổ 60 giây có vạch ngưỡng, mô hình 3D chuyển động theo số liệu khớp nối, và bảng lệnh.' },
      { n: '3', title: 'Cảnh báo', text: 'Pin yếu, động cơ nóng, lỗi robot, mất kết nối. Mỗi cảnh báo có mức độ và nút xác nhận đã xử lý.' },
      { n: '4', title: 'Gán nhãn dữ liệu', text: 'Vẽ khung quanh vật thể trên ảnh camera, chọn lớp bằng phím số, duyệt từng khung hình và xuất file COCO JSON để huấn luyện.' },
    ],
  },
  decisions: {
    eyebrow: '03 / QUYẾT ĐỊNH THIẾT KẾ',
    heading: 'Những chỗ dễ sai nhất khi làm giao diện realtime.',
    items: [
      {
        eyebrow: '01 / HIỆU NĂNG',
        title: 'Gom tin, vẽ 4 lần mỗi giây',
        text: 'Tin nhận về được xếp hàng và đổ vào store mỗi 250 ms. Dù 40 hay 400 tin một giây, giao diện chỉ vẽ lại khoảng 4 lần. Biểu đồ Chart.js được tạo một lần và cập nhật tại chỗ, không chạy hiệu ứng.',
      },
      {
        eyebrow: '02 / CẢNH BÁO',
        title: 'Báo khi vừa xảy ra, không báo liên tục',
        text: 'Cảnh báo chỉ bật khi một quy tắc chuyển từ ổn sang vi phạm. Robot nằm ở mức 9% pin không tạo ra 5 cảnh báo mỗi giây. Hai mức: dưới 20% pin là cảnh báo, dưới 10% là nghiêm trọng; động cơ trên 75°C và trên 85°C cũng vậy.',
      },
      {
        eyebrow: '03 / AN TOÀN',
        title: 'Lệnh chỉ bật khi hợp lệ',
        text: 'Nút Tạm dừng chỉ bật khi robot đang chạy, Tiếp tục chỉ bật khi đang dừng, robot mất kết nối thì khóa hết. Dừng khẩn cấp luôn hiện hộp xác nhận. Robot im lặng quá 3 giây được hiện là mất kết nối.',
      },
      {
        eyebrow: '04 / DỮ LIỆU',
        title: 'Nhắc khi vẽ trùng khung',
        text: 'Trong công cụ gán nhãn, khung mới chồng lên khung cũ quá 70% (IoU > 0,7) sẽ được cảnh báo trùng. Phím 1–4 chọn lớp, mũi tên đổi khung hình, Delete xóa khung, nên người gán nhãn không phải rời bàn phím.',
      },
    ],
  },
  gallery: {
    eyebrow: '04 / GÁN NHÃN DỮ LIỆU',
    heading: 'Chuẩn bị dữ liệu để dạy robot nhìn.',
    description:
      'Bốn lớp vật thể (thùng hàng, pallet, người, robot), trạng thái duyệt cho từng khung hình và xuất ra định dạng COCO JSON mà các công cụ huấn luyện thị giác máy tính đọc được.',
    images: [
      {
        src: '/images/roboops/annotation.jpg',
        w: 1440,
        h: 1000,
        alt: 'Màn gán nhãn dữ liệu: ảnh camera kho hàng tổng hợp có một khung nét đứt gán lớp person, bốn lớp box, pallet, person, robot bên phải, thanh chọn 12 khung hình và nút xuất COCO JSON',
      },
    ],
  },
  implementation: {
    eyebrow: '05 / KIẾN TRÚC',
    heading: 'Một lớp nhận dữ liệu, hai nguồn thay thế được.',
    description:
      'Giao diện không biết dữ liệu đến từ bộ mô phỏng trong trình duyệt (bản demo trên Vercel) hay từ một MQTT broker thật. Đổi nguồn chỉ là một menu chọn trên thanh trên cùng.',
    path: 'src /',
    tree: ['core/        mô phỏng, cảnh báo, ring buffer (không React)', 'transport/   Mock + MQTT, kiểm tra dữ liệu nhận', 'store/       Zustand, gom tin mỗi 250 ms', 'features/', '  ├─ fleet       chỉ số, bản đồ kho, bảng robot', '  ├─ robot       biểu đồ, 3D, bảng lệnh', '  ├─ alerts      danh sách + xác nhận', '  └─ annotation  gán nhãn, xuất COCO', 'i18n/        tiếng Việt / English'],
    stack: ['React 19', 'TypeScript', 'Zustand', 'Chart.js', 'Three.js', 'MQTT.js', 'Vitest', 'Docker'],
    priorities: [
      {
        title: 'Lịch sử nằm ngoài React',
        text: 'Mỗi robot giữ 300 mẫu gần nhất (60 giây ở 5 Hz) trong một ring buffer cố định. Biểu đồ chỉ đọc lại khi bộ đếm phiên bản đổi, không sao chép mảng qua store.',
      },
      {
        title: 'Không tin dữ liệu từ broker',
        text: 'Mọi tin nhận được đều được kiểm tra trước khi dùng; tin sai định dạng bị bỏ qua thay vì làm sập giao diện. Lệnh gửi đi dùng QoS 1 để chắc chắn tới nơi.',
      },
      {
        title: 'Chỉ tải khi cần',
        text: 'Three.js (~940 kB) và mqtt.js (~340 kB) được tách riêng và chỉ tải khi mở màn 3D hoặc chọn chế độ MQTT. Bộ mô phỏng dùng seed cố định nên chạy giống hệt trong trình duyệt, trong Docker và trong test.',
      },
    ],
    next: {
      title: 'Hạn chế và bước tiếp theo.',
      text: 'Đây là dự án luyện tập với dữ liệu mô phỏng, chưa chạy với robot thật và chưa có người vận hành nào dùng thử. Bước tiếp theo: lấy ảnh camera thật từ kho lưu trữ, thêm chế độ xem đám mây điểm lidar, đăng nhập và phân quyền ai được gửi lệnh, và test end-to-end bằng Playwright trên bộ Docker.',
    },
  },
};
