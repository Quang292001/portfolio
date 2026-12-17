/** Lĩnh vực và giai đoạn: dùng cho bộ lọc ở trang Dự án. */
export type Category = 'Frontend' | 'UI/UX' | 'Game' | 'Mobile';
export type Stage = 'done' | 'demo' | 'wip';

export type Project = {
  id: string;
  category: Category[];
  /** Thời điểm làm (commit đầu tiên của repo, hoặc ngày tạo bản thiết kế) */
  date: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
  stageBg: string;
  dark?: boolean; // true nếu nền thẻ tối
  ctaHref?: string; // link riêng cho nút trong mockup
  note?: string;
  links?: { label: string; href: string }[];
  /** Khung hình trong hero (kính ngắm). Thông số phơi sáng là một trò đùa của người chụp ảnh. */
  hero?: { image: string; kind: string; exposure: string };
  mockup:
    | {
        variant: 'split';
        url: string;
        brand: string;
        links: string;
        overline: string;
        headline: string[];
        text: string[];
        cta: string;
        image: string;
      }
    | {
        variant: 'overlay';
        url: string;
        brand: string;
        links: string;
        overline: string;
        headline: string[];
        cta: string;
        image: string;
      };
};

/** Dự án chính, theo thứ tự hiển thị. Dự án đầu tiên là thẻ lớn. */
export const projects: Project[] = [
  {
    id: 'roboops',
    date: '2026-12-11',
    category: ['Frontend'],
    title: 'RoboOps Console — Robot Fleet Dashboard',
    description:
      'Bảng điều khiển realtime cho đội robot kho hàng: 40 tin mỗi giây qua MQTT, biểu đồ trực tiếp, mô hình 3D, gửi lệnh, cảnh báo và công cụ gán nhãn dữ liệu huấn luyện.',
    tags: ['React 19 · TypeScript', 'Realtime · MQTT', 'Three.js'],
    href: '/projects/roboops',
    links: [
      { label: 'Live demo', href: 'https://roboops-console-five.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/Quang292001/roboops-console' },
    ],
    stageBg: '#0d1117',
    dark: true,
    hero: { image: '/images/hero/roboops.jpg', kind: 'Realtime · TypeScript', exposure: 'ISO 1600 · 1/250s' },
    mockup: {
      variant: 'overlay',
      url: 'roboops-console-five.vercel.app',
      brand: 'RoboOps',
      links: '',
      overline: '',
      headline: ['', ''],
      cta: '',
      image: '/images/roboops/card.jpg',
    },
  },
  {
    id: 'stride',
    date: '2026-05-23',
    category: ['Frontend', 'UI/UX'],
    title: 'SHOES — E-commerce Website',
    description:
      'Cửa hàng giày làm trọn vòng: chọn size, giỏ hàng, đặt hàng, theo dõi đơn và trang quản trị sản phẩm. Frontend React nối API .NET.',
    tags: ['UI/UX Design', 'React', '.NET API'],
    href: '/projects/stride',
    ctaHref: 'https://shoes-ecommerce-6xyg.vercel.app/',
    links: [
      { label: 'Live demo', href: 'https://shoes-ecommerce-6xyg.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/Quang292001/shoes-ecommerce' },
    ],
    stageBg: '#e8eef5',
    hero: { image: '/images/hero/shoes.jpg', kind: 'E-commerce · Full-stack', exposure: 'ISO 200 · 1/1000s' },
    mockup: {
      variant: 'split',
      url: 'https://shoes-ecommerce-6xyg.vercel.app/',
      brand: 'SHOES.',
      links: 'Bộ sưu tập     Nam     Nữ       Tìm kiếm  ⌕',
      overline: 'THE EVERYDAY COLLECTION',
      headline: ['Mỗi bước chân.', 'Một dấu ấn.'],
      text: ['Thiết kế nhẹ nhàng. Chuyển động tự do.', 'Tìm đôi giày dành riêng cho bạn.'],
      cta: 'Khám phá bộ sưu tập ↗',
      image: '/images/shoes.png',
    },
  },
  {
    id: 'firefly-maze',
    date: '2026-11-23',
    category: ['Game'],
    title: 'Firefly Maze — Browser Game',
    description:
      'Game mê cung trên trình duyệt: đom đóm nhặt đốm sáng giữa rừng đêm, né bóng ma. Tự làm từ ý tưởng, nhân vật, bảng màu đến code Canvas.',
    tags: ['Game Design', 'Graphic & UI', 'JavaScript · Canvas'],
    href: '/projects/firefly-maze',
    links: [
      { label: 'Chơi ngay', href: 'https://firefly-maze.vercel.app/' },
      { label: 'Source code', href: 'https://github.com/Quang292001/firefly-maze' },
      { label: 'Thiết kế Figma', href: 'https://www.figma.com/design/xmbIACuPCjCvDYtKwmGLCA/Firefly-Maze?node-id=0-1&t=JxCPRF4ggwhISEfG-0' },
    ],
    stageBg: '#06141b',
    dark: true,
    hero: { image: '/images/hero/firefly.jpg', kind: 'Game · Canvas', exposure: 'ISO 3200 · 1/30s' },
    mockup: {
      variant: 'overlay',
      url: 'firefly-maze.vercel.app',
      brand: 'FIREFLY MAZE',
      links: '',
      overline: '',
      headline: ['', ''],
      cta: '',
      image: '/images/firefly/desktop-1-start.png',
    },
  },
  {
    id: 'proptech',
    date: '2026-12-11',
    category: ['UI/UX'],
    title: 'Mặt Bằng — PropTech UI/UX Case Study',
    description:
      'Ứng dụng tìm nhà bằng bản đồ cho Thủ Đức: lọc theo khoảng cách đến ga metro, chạm từng phòng trên mặt bằng, tìm nhà bằng một câu nói. Từ nghiên cứu đến bàn giao.',
    tags: ['UI/UX Design', 'Design System', 'Prototype'],
    href: '/projects/proptech',
    links: [{ label: 'Case study đầy đủ', href: 'https://claude.ai/artifact/3vYQ5bZZSccZJt7rEVA2kz' }],
    stageBg: '#e6ebf2',
    hero: { image: '/images/hero/proptech.jpg', kind: 'UI/UX · PropTech', exposure: 'ISO 100 · f/8' },
    mockup: {
      variant: 'overlay',
      url: 'mat-bang · proptech',
      brand: 'Mặt Bằng',
      links: '',
      overline: '',
      headline: ['', ''],
      cta: '',
      image: '/images/proptech/4-prototype.jpg',
    },
  },
  {
    id: 'q-archives',
    date: '2026-11-13',
    category: ['UI/UX', 'Frontend'],
    title: 'Q.Archives — Photography Booking Website',
    description:
      'Website đặt lịch chụp ảnh concept: bộ sưu tập theo concept, ba gói chụp, chọn ngày giờ còn trống và giữ lịch bằng tiền cọc, tất cả trong một trang.',
    tags: ['UI/UX Design', 'React', 'Booking Flow'],
    href: '/projects/q-archives',
    ctaHref: 'https://website-studio-ten.vercel.app/',
    links: [
      { label: 'Live demo', href: 'https://website-studio-ten.vercel.app/' },
      { label: 'Thiết kế Figma', href: 'https://www.figma.com/design/HHHdjlqYYz6j6koO1pyH7G/LUMI-STUDIO-%E2%80%93-Photography-Booking-Website?node-id=16-2&t=UoFnpOsyyVfbWwTG-1' },
    ],
    stageBg: '#efebe3',
    hero: { image: '/images/hero/q-archives.jpg', kind: 'Booking · UX flow', exposure: 'ISO 100 · f/1.8' },
    mockup: {
      variant: 'split',
      url: 'website-studio-ten.vercel.app',
      brand: 'Q.Archives',
      links: 'Bộ sưu tập     Gói chụp     Giới thiệu     Liên hệ',
      overline: 'PHOTOGRAPHY · SÀI GÒN',
      headline: ['Lưu giữ những', 'khung hình đẹp nhất.'],
      text: ['Chụp concept sinh nhật, nàng thơ, cổ trang.', 'Chọn gói, chọn giờ, đặt lịch ngay trên web.'],
      cta: 'Xem bộ sưu tập ↗',
      image: '/images/q-archives.jpg',
    },
  },
];

/** Đang làm, bản demo và thử nghiệm: hiển thị gọn dưới lưới dự án. Link bắt đầu bằng / là trang trong portfolio. */
export const experiments: {
  title: string;
  date: string;
  /** Hiện ở trang chủ (tối đa 4 mục); mọi mục đều có ở trang Dự án */
  featured?: boolean;
  status?: string;
  stage: Stage;
  category: Category[];
  /** Ảnh thu nhỏ 16:10 */
  image: string;
  description: string;
  tags: string[];
  links: { label: string; href: string }[];
}[] = [
  {
    title: 'Tàng Thư Vỡ — Action Platformer',
    stage: 'wip',
    category: ['Game'],
    image: '/images/thumbs/tang-thu-vo.jpg',
    date: '2026-12-13',
    featured: true,
    status: 'Bản chơi thử',
    description: 'Game hành động màn hình ngang phong cách giấy gấp: Thợ Cắt Giấy cầm kéo lớn chạy, nhảy, lướt và cắt đôi quái giấy trong một thư viện khổng lồ. Chơi bằng bàn phím hoặc nút cảm ứng.',
    tags: ['Game design', 'Platformer 2D', 'Mobile + desktop'],
    links: [{ label: 'Chơi thử', href: 'https://tang-thu-vo.vercel.app/' }],
  },
  {
    title: 'Mùa Lúa — Game trồng lúa 3D',
    stage: 'wip',
    category: ['Game'],
    image: '/images/thumbs/mua-lua.jpg',
    date: '2026-12-03',
    featured: true,
    status: 'Đang làm',
    description: 'Cánh đồng lúa 5 giai đoạn đung đưa theo gió bằng shader, chu kỳ ngày đêm theo bảng màu 4 buổi trong Figma, nhân vật lội ruộng làm lúa rẽ ra. Bản đầu, chưa có vòng chơi hoàn chỉnh.',
    tags: ['Three.js', 'TypeScript', 'Shader'],
    links: [{ label: 'Source', href: 'https://github.com/Quang292001/mua-lua' }],
  },
  {
    title: 'App Cặp Đôi — Thiết kế sản phẩm',
    stage: 'wip',
    category: ['UI/UX', 'Mobile'],
    image: '/images/thumbs/cap-doi.jpg',
    date: '2026-11-20',
    featured: true,
    status: 'Đang thiết kế',
    description: 'App cho hai người yêu nhau xoay quanh một căn nhà thú cưng chung: chó mèo diễn lại mối quan hệ của hai người, camera kiểu Locket, lịch chung. Đã có nghiên cứu thị trường, spec và thiết kế UI; chưa code.',
    tags: ['UX research', 'Product spec', 'UI design'],
    links: [],
  },
  {
    title: 'Lumi Beauty — Flutter Shopping App',
    stage: 'demo',
    category: ['Mobile', 'Frontend'],
    image: '/images/hero/lumi-beauty.jpg',
    date: '2026-11-14',
    status: 'Bản demo',
    description: 'App mua mỹ phẩm bằng Flutter, chạy trên Android và web: đăng nhập JWT, cuộn tới đâu tải tới đó, giỏ hàng lưu SQLite. Dữ liệu từ API luyện tập, thanh toán giả lập.',
    tags: ['Flutter', 'REST API', 'SQLite'],
    links: [
      { label: 'Case study', href: '/projects/lumi-beauty' },
      { label: 'Demo', href: 'https://quang292001.github.io/lumi-beauty/' },
      { label: 'Source', href: 'https://github.com/Quang292001/lumi-beauty' },
    ],
  },
  {
    title: 'Habit Tracker — Study Planner',
    stage: 'demo',
    category: ['Frontend', 'UI/UX'],
    image: '/images/hero/habit.jpg',
    date: '2026-10-29',
    status: 'Bản demo',
    description: 'Theo dõi thói quen học tập với lịch, biểu đồ tiến độ và hai lối quay lại khi lỡ một ngày. Chạy hoàn toàn trên trình duyệt, chưa có tài khoản hay đồng bộ.',
    tags: ['React', 'TypeScript', 'localStorage'],
    links: [
      { label: 'Case study', href: '/projects/habit-tracker' },
      { label: 'Demo', href: 'https://habit-tracker-two-delta.vercel.app/' },
      { label: 'Source', href: 'https://github.com/Quang292001/habit-tracker' },
    ],
  },
  {
    title: 'Film Snake — Browser Game',
    status: 'Game nhỏ',
    stage: 'done',
    category: ['Game'],
    image: '/images/film-snake/desktop-1-guide.jpg',
    date: '2026-11-27',
    featured: true,
    description: 'Game rắn săn mồi chủ đề nhiếp ảnh: dải phim đầu máy ảnh nhặt cuộn phim, săn ảnh hiếm để mở khóa album. Canvas thuần, âm thanh tự tạo bằng Web Audio.',
    tags: ['Canvas 2D', 'Web Audio', 'localStorage'],
    links: [
      { label: 'Case study', href: '/projects/film-snake' },
      { label: 'Chơi ngay', href: 'https://film-snake.vercel.app/' },
      { label: 'Source', href: 'https://github.com/Quang292001/film-snake' },
    ],
  },
  {
    title: 'Crossing Saigon — Browser Game',
    status: 'Game nhỏ',
    stage: 'done',
    category: ['Game'],
    image: '/images/crossing-saigon/desktop-2-play.jpg',
    date: '2026-11-27',
    description: 'Game băng qua đường phố Sài Gòn: nhiếp ảnh gia né xe máy, taxi, xe buýt để tới dãy nhà phố chụp ảnh. Lần đầu dùng Phaser 3, hình vẽ và âm thanh tự làm.',
    tags: ['Phaser 3', 'Canvas 2D', 'Web Audio'],
    links: [
      { label: 'Case study', href: '/projects/crossing-saigon' },
      { label: 'Chơi ngay', href: 'https://crossing-saigon.vercel.app/' },
      { label: 'Source', href: 'https://github.com/Quang292001/crossing-saigon' },
    ],
  },
  {
    title: 'Nexus — Game Launcher',
    status: 'Bài tập',
    stage: 'demo',
    category: ['Frontend'],
    image: '/images/thumbs/nexus.jpg',
    date: '2026-10-27',
    description: 'Luyện bố cục ứng dụng nhiều khu vực: thư viện, khám phá theo thể loại, tìm kiếm và danh sách yêu thích lưu trên trình duyệt.',
    tags: ['React', 'Vite', 'localStorage'],
    links: [
      { label: 'Xem web', href: 'https://nexus-game-launcher-six.vercel.app/' },
      { label: 'Source', href: 'https://github.com/Quang292001/nexus-game-launcher' },
      { label: 'Figma', href: 'https://www.figma.com/design/svCHWcuikjBuidp7PztkvZ/Untitled?node-id=147-2&t=T7zIQ66bTARJhdha-1' },
    ],
  },
  {
    title: 'MỘC Studio — Landing Page',
    status: 'Bài tập',
    stage: 'demo',
    category: ['UI/UX', 'Frontend'],
    image: '/images/thumbs/moc-studio.jpg',
    date: '2026-11-12',
    description: 'Landing page một trang cho studio ảnh ở Củ Chi: bộ ảnh, bảng gói, quy trình và form đặt lịch. Ý tưởng studio ảnh đầu tiên, sau đó phát triển thành Q.Archives.',
    tags: ['HTML · CSS · JS', 'Responsive'],
    links: [
      { label: 'Xem web', href: 'https://landing-page-beta-jet.vercel.app/' },
      { label: 'Source', href: 'https://github.com/Quang292001/landing-page' },
    ],
  },
];
