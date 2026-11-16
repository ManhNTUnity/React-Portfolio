# Thiết kế: Làm mới giao diện Portfolio — hướng "Arcade Cabinet"

**Ngày:** 2026-11-16
**Trạng thái:** chờ duyệt
**Mockup:** https://claude.ai/artifact/8YvGt7nxd4gyEeuduT9iwH (artboard `Main.dc.html` — "A — Arcade Cabinet")

---

## 1. Ý định và lý do

Nguyễn Tiến Mạnh đã dùng giao diện hiện tại một thời gian và muốn một diện mạo mới. Đây **không** phải là phản ứng với một vấn đề đo được (không phải tỉ lệ phản hồi thấp, không phải lỗi hiển thị) — lý do là sự chán quen với một giao diện đã nhìn quá lâu.

Điều đó định hình phạm vi: việc cần làm là **đổi ngôn ngữ thị giác**, không phải tái cấu trúc thông tin. Cấu trúc 6 trang, nội dung và luồng điều hướng hiện tại được giữ nguyên.

Giao diện hiện tại là tổ hợp "GitHub dark `#0d1117` + gradient tím→cyan + card bo tròn" — tổ hợp phổ biến nhất trong portfolio developer vài năm gần đây. Hướng Arcade Cabinet rời khỏi đúng tổ hợp đó trong khi vẫn phát tín hiệu "người này làm game".

---

## 2. Mục tiêu

- Portfolio nhìn vào là nhận ra ngay thuộc về một **game developer**, không phải một web developer chung chung.
- Rời dứt khoát khỏi gradient tím→cyan và card bo tròn.
- Mỗi project hiển thị metadata (team size, thời lượng, platform, tech) ngay ở tầng danh sách, không bắt click vào mới thấy.
- Thứ mạnh nhất về chuyên môn — các system và tool đã xây — có một chỗ nhìn thấy được mà không phải đi sâu.
- Giữ nguyên tốc độ tải và khả năng đọc trên điện thoại.

## 3. Không làm (non-goals)

- **Không** đụng tới theme toggle và i18n. Đó là một task riêng, đã được chủ động gác lại ngày 2026-11-16.
- **Không** viết lại 177 câu ternary `theme === 'dark'` thành `dark:` variant của Tailwind.
- **Không** đổi nội dung bài blog và phần chữ trang About. Hero và mô tả card project **sẽ** được viết lại — xem §7.5.
- **Không** thêm/bớt route hoặc trang.
- **Không** dựng showreel video, không đổi cách nhúng video hiện tại.
- **Không** dọn code chết (`Header.jsx`, `NavButton.jsx`, `home/AboutMe.jsx`, file thừa trong `public/`) — trừ phần bị bắt buộc nêu ở §6.2.

## 4. Thất bại trông như thế nào (anti-goals)

Những điều này khiến công việc thất bại **kể cả khi nó chạy đúng**:

- Kết quả đọc ra là "template do AI sinh": gradient wash, card bo tròn đổ bóng, emoji làm icon.
- Giao diện ngầu nhưng recruiter không tìm thấy CV hoặc danh sách project trong vòng 5 phút.
- Khả năng đọc trên điện thoại kém đi so với hiện tại.
- Phạm vi phình ra, ôm luôn cleanup và i18n, rồi kéo dài nhiều tuần. Thà làm xong phần giao diện rồi dừng.
- Phong cách arcade bị đẩy quá tay thành trẻ con, làm người xem đánh giá thấp mức độ chuyên nghiệp.

---

## 5. Ràng buộc

- Giữ nguyên stack: React 19, Vite 7, Tailwind CSS 3, react-router-dom 7, lucide-react.
- Giữ nền tối. Lý do ở §6.1.
- Không thêm dependency nặng. Font nạp qua `<link>` Google Fonts trong `index.html`.
- Deploy trên Vercel với SPA rewrite (`vercel.json`) — không đổi.
- Tài sản hình ảnh: chỉ có screenshot tĩnh trong `public/images/`. Không có showreel, không có WebGL build nhúng được.
- Video project hiện nằm sau link Google Drive, convert sang `/preview` trong `ProjectDetail.jsx`. Giữ nguyên cơ chế này.

---

## 6. Các hướng đã cân nhắc

Ba hướng được dựng thành mockup thật với ảnh và nội dung thật của 5 project, rồi so cạnh nhau.

### A — Arcade Cabinet ← **đã chọn**

Portfolio dựng như màn chọn level. Nền mực, accent chanh + cam, chữ display khối đặc, viền 2px, không bo góc, không gradient. Hero có panel "PLAYER STATS" đọc như bảng chỉ số nhân vật.

- **Đánh đổi được:** giữ nền tối nên tái dùng được phần lớn nhánh `dark` của 177 ternary sẵn có. Không phải quay dựng gì mới — screenshot hiện có là đủ nguyên liệu, dù vẫn phải chọn lại và nén (§7.6). Nói đúng nghề ngay từ cái nhìn đầu.
- **Đánh đổi mất:** phong cách arcade nếu đẩy quá tay sẽ đọc ra non tay. Cần kỷ luật ở phần typography và khoảng trắng để giữ mức chuyên nghiệp.

### B — Studio Editorial

Nền giấy sáng `#F4F1EA`, chữ serif Fraunces, accent đất. Project là một index đánh số 01–05 kiểu tạp chí.

- **Đánh đổi được:** xa nhất khỏi giao diện cũ, đọc ra "senior" nhất, và là hướng duy nhất đỡ được tham vọng Product Owner mà trang About đang nói tới.
- **Đánh đổi mất:** lật sang nền sáng biến nhánh `dark` của toàn bộ 177 ternary thành việc phải viết lại — đúng lúc task theme vừa được gác. Và nó dựa nhiều vào chất lượng ảnh, thứ chưa đồng đều.

### C — Showreel

Media dẫn đầu: hero là ảnh gameplay full-bleed phủ scrim, nút "Watch the reel" làm hành động chính, project là các band toàn chiều rộng.

- **Đánh đổi được:** khớp nhất với thứ recruiter nói họ muốn — xem được game trước khi đọc chữ.
- **Đánh đổi mất:** sức mạnh của nó nằm ở cái reel mà hiện **chưa tồn tại**. Chọn C là tự nhận thêm việc dựng showreel 90 giây trước khi site chạy đúng ý. Video hiện tại sau link Drive không gánh được vai trò hero.

### Vì sao chọn A

Rẻ nhất để làm (giữ nền tối), không phụ thuộc tài sản chưa có (không cần reel), và vẫn đạt mục tiêu chính là rời khỏi diện mạo cũ. C mạnh hơn A **nếu** có showreel; B mạnh hơn **nếu** định hướng nghiêng về product/PO. Cả hai điều kiện đó hiện chưa đúng.

---

## 7. Thiết kế

### 7.1 Design token

**Màu**

| Vai trò | Giá trị | Dùng ở đâu |
|---|---|---|
| `bg` | `#0B0D10` | Nền trang |
| `surface` | `#11151A` | Card, panel |
| `surface-alt` | `#0E1216` | Dải section xen kẽ |
| `line` | `#1C2026` | Viền chính 2px, vạch ngăn section |
| `line-soft` | `#222931` | Vạch ngăn bên trong panel |
| `line-chip` | `#2A313A` | Viền chip metadata |
| `text` | `#E8EAED` | Chữ chính |
| `text-muted` | `#A8B0B8` | Mô tả, đoạn phụ |
| `text-dim` | `#8B939C` | Nhãn, chú thích |
| `accent` | `#C6F432` | Nhấn chính (lime) |
| `accent-warm` | `#FF6B35` | Nhấn phụ, số thứ tự |
| `on-accent` | `#0B0D10` | Chữ trên nền accent |

Tỉ lệ tương phản đã kiểm: `#E8EAED`/`#0B0D10` ≈ 15:1; `#A8B0B8`/`#0B0D10` ≈ 9:1; `#8B939C`/`#0B0D10` ≈ 6:1; `#C6F432`/`#0B0D10` ≈ 14:1. Tất cả đạt WCAG AA cho cả chữ nhỏ.

**Chữ**

- Display: **Archivo Black** — viết hoa, `letter-spacing` từ `-0.02em` đến `-0.035em`. Dùng cho H1, tiêu đề section, tên project.
- Thân: **Inter** 400/500/600.
- Metadata: **JetBrains Mono** 400/700 — viết hoa, `letter-spacing` `0.08em`–`0.16em`. Dùng cho nhãn, chip, số thứ tự, đường dẫn.

Thang cỡ chữ: H1 82px (mobile thu còn 44px), H2 30px, tên project 17–20px, thân 14–17px, chip 10.5px, nhãn mono 11–13px.

**Hình khối**

- `border-radius: 0` ở mọi nơi. Đây là khác biệt cốt lõi so với `rounded-xl`/`rounded-full` đang dùng khắp site hiện tại.
- Viền card và section: `2px solid var(--line)`. Viền chip: `1px solid var(--line-chip)`.
- **Không có gradient nào.** Mọi `bg-gradient-to-*` và `bg-clip-text text-transparent` hiện có bị gỡ.
- Không đổ bóng. Trạng thái hover thể hiện bằng đổi màu viền sang `accent`.
- Icon: `lucide-react` giữ nguyên, hoặc inline SVG nét. Không dùng emoji.

### 7.2 Thành phần dùng chung

- **Chip metadata** — mono 10.5px, viền 1px, padding `6px 9px`, chữ `text-dim`.
- **Nút đặc** — nền `accent` hoặc `accent-warm`, chữ `on-accent`, mono, không bo góc, padding `15px 24px`.
- **Nút viền** — viền 2px `line-chip`, chữ `text`.
- **Vạch ngăn section** — `border-top: 2px solid var(--line)` chạy hết chiều rộng.
- **Nhãn section** — mono viết hoa, `letter-spacing: 0.14em`, màu `text-dim` hoặc `accent`.

Mọi vùng bấm được giữ tối thiểu 44px chiều cao.

### 7.3 Áp lên từng trang

**`/` — Home**

| Section | Thay đổi |
|---|---|
| `HeroSection` | Bỏ khối code C# giả lập `ManhUnityDev`, thay bằng panel **PLAYER STATS** (EXPERIENCE / SHIPPED / ENGINE / PLATFORMS) viền 2px. H1 rút còn tên riêng ở cỡ 82px Archivo Black, thêm dòng eyebrow mono và một câu bio (§7.5). Giữ 4 social icon và nút tải CV. Nút chính đổi thành `▸ SELECT PROJECT`. |
| `ProjectHighlights` | Thành grid **SELECT A PROJECT** hiển thị cả 5 project: card đầu span 2 cột, 4 card còn lại 1 cột. Mỗi card có ảnh bìa (§7.6), tên, mô tả 1 câu (§7.5), dải chip metadata, số thứ tự màu `accent-warm`, và link ra ngoài nếu project có (§8.10). |
| `BlogPreview` | Giữ nguyên cấu trúc carousel/grid, đổi sang card viền vuông, bỏ gradient tiêu đề. |
| `TechStack` | Giữ nguyên **3 nhóm đang render** và nội dung (nhóm Databases hiện bị comment `/* */` trong file — để nguyên như vậy). Đổi tiêu đề sang Archivo Black không gradient, nhãn nhóm sang mono. |
| `ContactFooter` | Viền vuông, bỏ gradient, chữ copyright sang mono. |
| **mới** | Dải **SYSTEMS & TOOLS** — xem §7.4. |

**`/projects`** — tiêu đề Archivo Black, danh sách dùng cùng loại card với grid ở Home.

**`/projects/:id`** — thêm khối metadata cố định ngay đầu trang (role · team · duration · platform · engine) trước phần Overview. Các section Main Responsibilities / Game Features / Game Technology giữ nguyên nội dung, đổi sang viền vuông và nhãn mono. Grid screenshot giữ cơ chế `screenshotColumns`. Khối nhúng video giữ nguyên logic.

**`/blogs`** — timeline theo năm giữ nguyên, mốc năm chuyển sang Archivo Black cỡ lớn, card bài viết viền vuông.

**`/blogs/:slug`** — lưu ý: `marked` và `dompurify` có trong `package.json` nhưng **không được import ở đâu cả**. Markdown thực tế được dựng bởi `src/hook/parseMarkdown.js`, một parser tự viết nhúng thẳng class Tailwind vào từng thẻ nó sinh ra (`text-gray-300`, `bg-gray-800 text-purple-300`, `rounded-lg`, `border-gray-700`…). Việc cần làm là **sửa các chuỗi class ngay trong `parseMarkdown.js`**, không phải viết CSS cho output của `marked`. Parser này không xử lý `blockquote` và `h4` — hai thẻ đó nằm ngoài tầm với trừ khi mở rộng parser, và việc đó không thuộc phạm vi lần này. `pre`/`code` dùng JetBrains Mono. Panel TOC và nút đổi cỡ chữ giữ chức năng, đổi sang viền vuông; `extractHeadings` phải tiếp tục sinh slug khớp với id của heading.

**`/aboutme`** — timeline Growth Journey giữ nội dung, chấm mốc chuyển sang vuông, năm dùng `accent-warm`. Khối ảnh xếp chồng giữ nguyên bố cục (xem §9 về lỗi hiện có).

### 7.4 Nội dung mới duy nhất: dải "Systems & tools"

Bốn ô, mỗi ô có icon SVG nét, tiêu đề và một câu:

1. **Behaviour-tree AI** — logic enemy modular, vượt khỏi state machine viết tay.
2. **Netcode NPC sync** — trạng thái NPC nhất quán qua các phiên Mixed Reality nối mạng.
3. **CSV level generator** — tool editor biến bảng tính thành level chơi được.
4. **Object pooling** — spawn không cấp phát, đã viết chi tiết trên blog.

Cả bốn đều rút ra từ dữ liệu đã có trong `projects.js` và `blogPosts.js`, không phải thông tin mới. Lý do thêm: đây là thứ phân biệt rõ nhất về chuyên môn nhưng hiện chỉ tồn tại dưới dạng bullet bên trong trang chi tiết, không ai thấy trước khi click. Nghiên cứu 45 portfolio game dev cho thấy "tách riêng systems/tools" là một archetype được dùng lặp lại cho vị trí programmer.

### 7.5 Chữ viết mới

*Quyết định của chủ dự án.* Mockup đã duyệt chứa chữ chưa có trên site, và cỡ chữ 82px Archivo Black chỉ hoạt động với một H1 ngắn — câu `"Hello, This is Nguyen Tien Manh, I'm a Unity Game Developer"` ở cỡ đó sẽ nuốt hết màn hình và hỏng hero trên điện thoại. Nên những phần sau được viết mới bằng tiếng Anh:

- **Hero:** một dòng eyebrow (kiểu `UNITY GAMEPLAY PROGRAMMER — HANOI, VIETNAM`), H1 rút còn tên riêng, và một câu bio nêu rõ loại công việc.
- **Card project:** mỗi project một câu mô tả **nêu vai trò của mình trước**, thay cho `description` hiện tại vốn là một đoạn giới thiệu sản phẩm. Ví dụ Divine Chess: "Puzzle-mode logic and leaderboards, shop and profile UI, plus the WebGL / iOS / Android ship pipeline" thay cho "A multi-platform chess game featuring engaging puzzle modes…".
- **Chip metadata:** chuỗi ngắn viết tay (`TEAM 5`, `14 MONTHS`, `SOLO`, `LEAD SUPPORT`) thay vì cắt máy móc từ `teamSize` / `duration` — cắt máy móc sẽ ra `14 MONTHS (SEPTEMBER 2024 - NOVEMBER 2025)` ở cỡ 10.5px.

Tổng khoảng 8 câu mới. Field cũ `description` giữ nguyên cho trang chi tiết; card dùng field mới. Tôi draft bản đầu, chủ dự án sửa lại giọng — đây là mô tả kinh nghiệm làm việc nên phải nghe ra giọng của chính mình.

Trang chi tiết vẫn phải hiện **platform** ở tầng danh sách theo mục tiêu §2, nên chip platform là bắt buộc trên mỗi card, không được bỏ như trong mockup.

### 7.6 Ảnh bìa

*Quyết định của chủ dự án.* `projects.js` hiện chỉ có `screenshots[]`, không có field ảnh bìa. Lấy mặc định `screenshots[0]` sẽ đặt `divine-chess1.jpg` nặng **3.9MB** ngay trên màn hình đầu, và ảnh dọc chụp điện thoại của BallSort / HotDog Bush khi crop về 16:7 sẽ mất gần hết nội dung.

Nên:

- Thêm field `cover` cho từng project, **chọn tay** ảnh hợp tỉ lệ ngang.
- Resize và nén lại ảnh bìa. Mục tiêu: mỗi ảnh bìa **dưới 250KB**, tổng tải của màn hình đầu **dưới 1MB**.
- StrikerXR chỉ có đúng một ảnh `.webp` vì lý do bảo mật quân sự — card của nó dùng ảnh đó, chấp nhận chất lượng sẵn có.
- `me.jpg` (17MB) không xuất hiện trên trang chủ nhưng vẫn nên nén cùng đợt.

---

## 8. Những quyết định tôi tự chốt

Nêu rõ để có thể bị phủ quyết:

1. **Lần này chỉ làm dark.** Token màu cho light sẽ được định nghĩa để sau này còn dùng, nhưng **không** tinh chỉnh từng component ở chế độ sáng. Lý do: nút đổi theme hiện không bấm được (`Header.jsx` không được import ở đâu), và task theme đang được gác. Làm một biến thể sáng đầy đủ lúc này là công sức cho thứ chưa ai nhìn thấy được.

2. **`ProjectHighlights` sẽ đọc từ `projects.js`.** Đây vốn là một việc trong task cleanup đang gác, nhưng lần này bắt buộc: mảng `featuredProjects` hardcode có field `gradient` — field đó chết theo thiết kế mới — và card mới cần metadata chỉ có trong `projects.js`.

3. **Bỏ khối code C# giả ở hero.** Nó là motif của web developer portfolio; không portfolio game dev nào trong 45 mẫu khảo sát mở đầu bằng code giả.

4. **Tech Stack giữ đúng những gì đang render: 3 nhóm, 13 icon.** Nhóm Databases (PostgreSQL / MongoDB / MySQL / Redis) đã bị comment `/* */` sẵn trong `TechStack.jsx` — không khôi phục. Trước đó tôi có nói 8/17 icon làm loãng tín hiệu; con số đó tính cả nhóm đã tắt, nên thực tế vấn đề nhẹ hơn tôi tưởng. Dù sao đổi nội dung cũng không thuộc phạm vi lần này.

5. **Font nạp qua `<link>` Google Fonts trong `index.html`**, kèm `display=swap`. Không self-host ở bước này.

6. **Không dùng `dark:` variant.** Giữ nguyên kiểu viết ternary hiện có để thay đổi nằm gọn trong giá trị màu, không lan thành refactor 177 chỗ.

7. **Navbar giữ nhãn route hiện có** — `HOME / PROJECTS / BLOGS / ABOUT` và điều hướng thật. Mockup vẽ `WORK / SYSTEMS / BLOG / ABOUT` kèm nút CV trên header; đó là chữ của mockup, không phải quyết định. `Layout.jsx` chỉ đổi màu, chữ và hình khối: bỏ gradient ở logo, bỏ `rounded-xl` ở menu mobile, đổi active state từ tím sang lime. Nút tải CV ở lại hero. Không chuyển sang điều hướng bằng anchor.

8. **Khối metadata trang chi tiết chỉ dùng field đang tồn tại: `team · duration · platform`.** Bỏ `role` và `engine` khỏi spec — `projects.js` không có hai field đó cho bất kỳ project nào, và tạo chúng đồng nghĩa với viết nội dung mới. Khối mới **thay thế** các dòng tương ứng đang nằm trong "Project Overview", không nhân đôi.

9. **Blog detail: sửa class ngay trong `parseMarkdown.js`, không thay bằng `marked`.** Rẻ hơn hẳn và không đánh đổi rủi ro regression cho TOC, bảng và list lồng nhau để lấy về `blockquote` + `h4` — hai thẻ mà các bài hiện có chưa dùng tới.

10. **Giữ hai link ra ngoài đang sống.** `https://diinterplay.com` và trang Play Store của HotDog Bush hiện chỉ tồn tại trong mảng `featuredProjects` sắp bị gỡ. Đó là đường duy nhất từ portfolio tới một bản chơi được — để mất là làm site kém đi, không phải là giữ phạm vi. Thêm field link vào `projects.js` và hiện trên cả card lẫn trang chi tiết.

11. **Home hiển thị cả 5 project** theo đúng grid đã duyệt (1 card lớn + 4 card nhỏ), nên không còn nút "View All Projects". `/projects` vẫn nằm trong nav và vẫn là đích của nút "Back to Projects" ở trang chi tiết.

Hai điều sau **không** phải quyết định của tôi mà của chủ dự án, chốt ngày 2026-11-16: viết chữ mới cho hero và card project (§7.5), và chọn tay ảnh bìa rồi nén lại (§7.6). Cả hai đều mở rộng phạm vi so với bản thảo đầu, và đều có lý do kỹ thuật bắt buộc chứ không phải sở thích.

---

## 9. Lỗi đã biết, không sửa trong phạm vi này

Ghi lại để không bị hiểu là bỏ sót:

- `tailwind.config.js` thiếu `darkMode: 'class'`, nên dòng `document.documentElement.classList.toggle('dark', ...)` trong `ThemeContext.jsx` hiện không có tác dụng gì.
- Khối ảnh trang About có `title="Click to see next photo"` nhưng `useState(0)` không có setter và không có handler `onClick` — bấm không xảy ra gì.
- Nav "ARCHIVES" trong `Header.jsx` trỏ tới route `/archives` không tồn tại.
- `marked` và `dompurify` nằm trong `package.json` nhưng không được import ở đâu; `BlogDetail.jsx` dùng `dangerouslySetInnerHTML` với output của parser tự viết, không qua sanitize.
- `contact.copyright` trong `en.json`/`vi.json` ghi tên người khác — nhưng hai file locale này **không bao giờ tới được UI** (`useTranslation` chỉ được gọi trong `Header.jsx` đã chết và trong `ThemeContext.jsx`), còn `ContactFooter.jsx` hardcode đúng tên. Nên đây là rác trong file, không phải lỗi hiển thị.

---

## 10. Để lại cho người xây

- Thứ tự triển khai file và cách chia commit.
- Có đưa token màu vào `tailwind.config.js` (`theme.extend.colors`) hay viết thẳng giá trị hex — chọn cách nào ít ma sát hơn với kiểu ternary hiện có.
- Chi tiết trạng thái `hover` / `focus-visible` của từng loại thành phần.
- Thang spacing cụ thể và breakpoint responsive của từng component.
- Có tách các thành phần dùng chung (chip, nút, nhãn section) thành component React riêng hay để inline.
- Công cụ và tham số cụ thể để nén ảnh — §7.6 chốt mục tiêu dung lượng, không chốt cách đạt.
- Tên và hình dạng của field link ngoài thêm vào `projects.js` (§8.10), và cách thể hiện nó trên card.
