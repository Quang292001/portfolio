import type { ProductStudy } from '../pages/ProductCaseStudy';

// Nội dung case study Lumi Beauty. Số liệu (debounce 400 ms, freeship từ 500K, phí ship 30K, 17 test...) lấy từ repo lumi-beauty.
const IMG = '/images/lumi-beauty';

export const lumiBeauty: ProductStudy = {
  eyebrow: 'CASE STUDY / MOBILE · FLUTTER · REST API',
  title: ['Lumi Beauty —', 'một vòng mua sắm trọn vẹn trên điện thoại.'],
  summary:
    'Ứng dụng mua mỹ phẩm viết bằng Flutter, chạy trên Android và trên web: đăng nhập, xem sản phẩm theo danh mục, tìm kiếm, xem chi tiết, lưu yêu thích, giỏ hàng và đặt hàng. Mình làm để học Flutter qua một luồng mua sắm đầy đủ, không dừng ở vài màn hình mẫu.',
  links: [
    { label: 'Demo bản web', href: 'https://quang292001.github.io/lumi-beauty/', icon: 'arrow' },
    { label: 'Source code', href: 'https://github.com/Quang292001/lumi-beauty', icon: 'github' },
  ],
  hero: {
    src: `${IMG}/all.jpg`,
    w: 1600,
    h: 900,
    alt: 'Bốn màn hình Lumi Beauty trên điện thoại: đăng nhập, trang chủ có ô tìm kiếm và tab Trang điểm, Chăm sóc da, Nước hoa; chi tiết sản phẩm có giá giảm và nút Thêm vào giỏ; giỏ hàng có phí vận chuyển và tổng cộng',
  },
  status:
    'Dữ liệu sản phẩm lấy từ DummyJSON (API công khai để luyện tập), đặt hàng là giả lập thanh toán khi nhận hàng. Đăng nhập thử bằng nút "Dùng tài khoản demo". Mình dùng Claude Code để viết phần lớn code; phần của mình là chọn phạm vi, thiết kế và kiểm tra từng tính năng chạy đúng.',
  metadata: [
    { label: 'VAI TRÒ', value: 'Thiết kế · Mobile' },
    { label: 'DỰ ÁN', value: 'Cá nhân · học Flutter' },
    { label: 'CÔNG NGHỆ', value: 'Flutter 3 · Dart · Provider · SQLite' },
    { label: 'NỀN TẢNG', value: 'Android · iOS · Web' },
  ],
  challenge: {
    eyebrow: '01 / VẤN ĐỀ',
    heading: ['Học một framework mới,', 'đừng chỉ học màn hình mẫu.'],
    text: 'Tutorial Flutter thường dừng ở một danh sách sản phẩm đẹp. Phần khó nằm phía sau: đăng nhập rồi tự đăng nhập lại, phân trang khi cuộn, giỏ hàng còn nguyên sau khi tắt app, và mỗi màn gọi API đều phải xử lý lúc đang tải, lúc lỗi, lúc trống. Mình chọn một app mua mỹ phẩm 7 màn hình để buộc phải làm đủ những phần đó.',
    goalsTitle: 'Ba mục tiêu',
    goals: [
      { n: '01', title: 'Đủ một vòng mua', text: 'Từ đăng nhập đến đặt hàng, không màn nào là ảnh tĩnh.' },
      { n: '02', title: 'Không mất dữ liệu', text: 'Giỏ hàng và yêu thích lưu trên máy, mở lại app vẫn còn.' },
      { n: '03', title: 'Không màn trắng', text: 'Mọi màn gọi API đều có trạng thái đang tải, lỗi kèm nút thử lại và trống.' },
    ],
  },
  flow: {
    eyebrow: '02 / LUỒNG MUA',
    heading: 'Bốn tab, một luồng mua liền mạch.',
    description: 'Thanh dưới có bốn tab: Trang chủ, Yêu thích, Giỏ hàng, Tài khoản. Màu xanh lá cho hành động, cam chỉ dành cho giá và khuyến mãi.',
    image: {
      src: `${IMG}/browse.jpg`,
      w: 1000,
      h: 1000,
      alt: 'Hai màn hình: trang chủ với lưới sản phẩm có nhãn giảm giá màu cam, và chi tiết sản phẩm có giá sau giảm, tồn kho, freeship và nút Thêm vào giỏ',
    },
    steps: [
      { n: '1', title: 'Đăng nhập', text: 'Kiểm tra form, nhận token JWT, lần sau mở app tự đăng nhập lại bằng token đã lưu.' },
      { n: '2', title: 'Xem và tìm', text: 'Ba danh mục dạng tab, cuộn tới đâu tải thêm tới đó, kéo xuống để làm mới. Ô tìm kiếm chờ 400 ms sau khi ngừng gõ mới gọi API.' },
      { n: '3', title: 'Chi tiết', text: 'Ảnh sản phẩm, giá sau giảm theo VND, số hàng còn lại, mô tả và đánh giá của khách.' },
      { n: '4', title: 'Giỏ hàng', text: 'Sửa số lượng, vuốt để xóa, không vượt quá tồn kho. Phí ship 30.000₫, miễn phí từ 500.000₫, có dòng nhắc "mua thêm bao nhiêu để được miễn phí".' },
    ],
  },
  decisions: {
    eyebrow: '03 / QUYẾT ĐỊNH',
    heading: 'Chọn cái đủ dùng, và biết khi nào phải đổi.',
    items: [
      {
        eyebrow: '01 / STATE',
        title: 'Provider thay vì Bloc',
        text: 'Với app 7 màn hình, Provider ít code khuôn mẫu hơn mà vẫn tách được state khỏi giao diện. Nếu app lớn lên, mình sẽ cân nhắc lại.',
      },
      {
        eyebrow: '02 / LƯU TRỮ',
        title: 'Giỏ hàng trong SQLite',
        text: 'Giỏ hàng là dữ liệu có cấu trúc (sản phẩm, số lượng, giới hạn tồn kho) cần truy vấn, nên dùng SQLite thay vì shared_preferences. Token đăng nhập thì chỉ cần shared_preferences.',
      },
      {
        eyebrow: '03 / TÌM KIẾM',
        title: 'Chờ 400 ms rồi mới tìm',
        text: 'Gọi API sau mỗi phím gõ vừa tốn vừa làm danh sách nhấp nháy. Chờ người dùng ngừng gõ 400 ms đổi lấy một chút trễ, nhưng ít lời gọi API hơn hẳn.',
      },
      {
        eyebrow: '04 / CHIA SẺ',
        title: 'Có bản web để ai cũng thử được',
        text: 'Nhà tuyển dụng ít khi cài file APK. Bản web chạy SQLite bằng WebAssembly nên mở link là dùng được, đổi lại lần tải đầu chậm hơn.',
      },
    ],
  },
  gallery: {
    eyebrow: '04 / GIỎ HÀNG & ĐĂNG NHẬP',
    heading: 'Những màn hình ít ai khoe, nhưng quyết định người ta có mua không.',
    description:
      'Giỏ hàng luôn cho thấy tạm tính, phí vận chuyển và tổng cộng trước khi bấm Đặt hàng. Màn đăng nhập có sẵn nút dùng tài khoản demo để người thử không phải đoán mật khẩu.',
    images: [
      {
        src: `${IMG}/cart.jpg`,
        w: 1600,
        h: 900,
        alt: 'Màn giỏ hàng với một sản phẩm, dòng nhắc mua thêm 276.000₫ để được miễn phí vận chuyển, tạm tính, phí vận chuyển, tổng cộng và nút Đặt hàng; bên cạnh là màn đăng nhập có nút dùng tài khoản demo',
      },
    ],
  },
  implementation: {
    eyebrow: '05 / KIẾN TRÚC',
    heading: 'Giao diện không biết dữ liệu nằm ở đâu.',
    description:
      'Luồng dữ liệu đi một chiều: Widget → Provider → Service hoặc Repository → API hoặc SQLite. Provider làm việc với một CartRepository trừu tượng chứ không gọi thẳng SQLite, nên test được bằng repository giả.',
    path: 'lib /',
    tree: ['core/        ApiClient, theme, định dạng tiền', 'models/      Product, Review, User, CartItem', 'services/    ProductService, AuthService (REST)', 'data/        AppDatabase (SQLite) + Repository', 'providers/   Auth, Cart, Favorite, PagedProducts', 'screens/     7 màn hình', 'widgets/     ProductCard, PagedProductGrid…'],
    stack: ['Flutter 3', 'Dart 3', 'Provider', 'SQLite', 'REST API', 'JWT', 'flutter_test'],
    priorities: [
      {
        title: 'Một ApiClient cho mọi lời gọi',
        text: 'Tự viết lớp gọi API: base URL, gắn token Bearer, timeout và chuyển lỗi mạng thành thông báo dễ hiểu, để màn hình nào cũng hiện lỗi theo cùng một cách.',
      },
      {
        title: 'Phân trang khi cuộn',
        text: 'Danh sách sản phẩm tải từng trang theo skip/limit khi cuộn gần cuối, kèm kéo để làm mới. Phần này có test riêng cho provider phân trang.',
      },
      {
        title: 'Có test',
        text: '17 test gồm unit test cho model và provider (giỏ hàng, phân trang) và widget test, chạy bằng flutter test.',
      },
    ],
    next: {
      title: 'Hạn chế và bước tiếp theo.',
      text: 'Thanh toán đang là giả lập, dữ liệu đến từ API luyện tập và app chưa có người dùng thật thử. Bước tiếp theo: làm thanh toán thật và đo xem người dùng rời luồng mua ở bước nào, rồi sửa đúng chỗ đó.',
    },
  },
};
