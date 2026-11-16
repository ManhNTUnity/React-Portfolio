# Arcade Cabinet Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thay ngôn ngữ thị giác của portfolio sang hướng "Arcade Cabinet" trên cả 6 trang, giữ nguyên cấu trúc route và nội dung blog.

**Architecture:** Token màu và font khai báo một lần trong `tailwind.config.js`, các component dùng class Tailwind có tên (`bg-arcade-bg`, `font-display`) thay cho giá trị hex rải rác. Giữ nguyên kiểu viết ternary `theme === 'dark' ? … : …` hiện có — chỉ đổi giá trị bên trong, không refactor sang `dark:` variant. Hai component dùng chung (`Chip`, `SectionHeading`) được tách ra để 6 trang không lặp lại cùng một chuỗi class.

**Tech Stack:** React 19, Vite 7, Tailwind CSS 3, react-router-dom 7, lucide-react. Không thêm dependency.

**Spec:** `docs/superpowers/specs/2026-11-16-portfolio-arcade-redesign-design.md`

## Ghi chú về cách kiểm chứng

Dự án này **không có test runner**: `package.json` chỉ có `dev`, `build`, `lint`, `preview`; không có vitest/jest và không có file test nào. Thêm hạ tầng test nằm ngoài phạm vi spec (§3, và anti-goal "phạm vi phình ra" ở §4).

Vì vậy mỗi task kết thúc bằng ba bước kiểm chứng thật, thay cho vòng TDD:

1. `npm run lint` — không lỗi mới.
2. `npm run build` — build thành công.
3. Một **kiểm tra mắt** được nêu đích danh: mở `npm run dev`, vào đúng URL ghi trong task, và xác nhận từng điểm liệt kê — ở **1280px** và ở **375px**.

Bước 3 luôn liệt kê cụ thể phải nhìn thấy gì. "Trông ổn" không phải kết quả kiểm chứng.

## Global Constraints

Mọi task đều phải tuân thủ, không nhắc lại trong từng task:

- Màu, đúng giá trị: `bg #0B0D10`, `surface #11151A`, `surface-alt #0E1216`, `line #1C2026`, `line-soft #222931`, `line-chip #2A313A`, `text #E8EAED`, `muted #A8B0B8`, `dim #8B939C`, `accent #C6F432`, `warm #FF6B35`, `on-accent #0B0D10`.
- Chữ: display **Archivo Black** (viết hoa, tracking `-0.02em`…`-0.035em`), thân **Inter** 400/500/600, metadata **JetBrains Mono** 400/700 (viết hoa, tracking `0.08em`…`0.16em`).
- `border-radius: 0` ở mọi nơi. Gỡ sạch `rounded-*` trong file mình chạm tới.
- **Không một gradient nào.** Gỡ hết `bg-gradient-to-*` và `bg-clip-text text-transparent`.
- Không `shadow-*`. Trạng thái hover thể hiện bằng đổi màu viền sang `accent`.
- Viền card/section `2px`, viền chip `1px`.
- Mọi vùng bấm được cao tối thiểu `44px`.
- Chỉ làm dark. Nhánh light của ternary để nguyên, không tinh chỉnh.
- Không dùng `dark:` variant. Không đổi/thêm route. Không sửa `Header.jsx`, `NavButton.jsx`, `home/AboutMe.jsx` (code chết, thuộc task dọn dẹp riêng).
- Icon: `lucide-react` hoặc inline SVG nét. Không emoji.
- Mỗi ảnh bìa `< 250KB`; tổng tải màn hình đầu `< 1MB`.

## Review Focus

Năm trường hợp spec hàm ý nhưng không task nào tự nhiên chạm tới. Mỗi dòng đã được gắn test vào task sở hữu code:

1. **Project không có link ngoài** — StrikerXR, Infinity Gunfight, BallSort không có `externalUrl`; card và trang chi tiết không được render nút link rỗng hay `undefined`. → Task 6, Task 10.
2. **Màn hình 375px** — H1 cỡ 82px, grid 3 cột và dải chip phải xuống dòng chứ không tràn ngang. Spec §2 đặt mục tiêu giữ khả năng đọc trên điện thoại. → Task 5, Task 6, Task 9.
3. **URL không khớp dữ liệu** — `/projects/999` và `/blogs/khong-ton-tai` render màn "Not Found"; hai màn này nằm ngoài luồng chính nên rất dễ bị bỏ lại màu tím cũ. → Task 10, Task 12.
4. **Markdown chứa thẻ parser không hỗ trợ** — `parseMarkdown.js` không xử lý `>` blockquote và `####`; nội dung đó lọt ra dưới dạng chữ thô. Phải xác nhận nó không vỡ layout sau khi đổi class. → Task 12.
5. **Project chỉ có một ảnh và không có video** — StrikerXR có đúng một `.webp` và `videoUrl: ""`; trang chi tiết không được render khung video rỗng, grid screenshot một ảnh không được vỡ. → Task 10.

---

### Task 1: Design token và font

**Files:**
- Modify: `tailwind.config.js`
- Modify: `index.html`
- Modify: `src/index.css`

**Interfaces:**
- Produces: class Tailwind `bg-arcade-bg`, `bg-arcade-surface`, `bg-arcade-surface-alt`, `border-arcade-line`, `border-arcade-line-soft`, `border-arcade-line-chip`, `text-arcade-text`, `text-arcade-muted`, `text-arcade-dim`, `text-arcade-accent`, `text-arcade-warm`; và `font-display`, `font-body`, `font-mono`. Mọi task sau dùng những tên này, không viết hex trực tiếp.

- [ ] **Step 1: Thêm token vào `tailwind.config.js`**

Trong `theme.extend`, thêm `colors.arcade` với 11 khoá đúng tên và giá trị ở Global Constraints, và `fontFamily` với ba khoá `display: ['"Archivo Black"', 'sans-serif']`, `body: ['Inter', 'system-ui', 'sans-serif']`, `mono: ['"JetBrains Mono"', 'monospace']`. Giữ nguyên khối `animation` đang có. Không thêm `darkMode` (spec §9 liệt kê đây là lỗi đã biết, không sửa lần này).

Thêm tiếp `colors.arcadeLight` theo spec §8.1 — bộ token sáng được **định nghĩa sẵn cho lần sau**, không component nào dùng tới trong plan này: `bg #F2F3F0`, `surface #FFFFFF`, `surface-alt #E9EBE6`, `line #D2D6CE`, `line-soft #E0E3DC`, `line-chip #C8CDC2`, `text #11151A`, `muted #41474E`, `dim #5C636B`, `accent #5C7A09`, `warm #C1430F`. Hai màu accent được làm tối đi so với bản dark để đạt tương phản ≥ 4.5:1 trên nền sáng — `#C6F432` trên nền trắng chỉ đạt khoảng 1.5:1, không dùng lại được.

- [ ] **Step 2: Nạp font trong `index.html`**

Thêm một `<link rel="stylesheet">` tới `https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;700&display=swap` trong `<head>`.

- [ ] **Step 3: Đặt font nền trong `src/index.css`**

Cho `body` dùng `font-body`. Không đụng tới các directive `@tailwind` đang có.

- [ ] **Step 4: Kiểm chứng**

Chạy `npm run lint` và `npm run build` — cả hai phải sạch. Chạy `npm run dev`, mở `/`, mở DevTools và xác nhận: `document.fonts.check('1em "Archivo Black"')` trả về `true`, và một phần tử bất kỳ đặt class `text-arcade-accent` ra đúng `rgb(198, 244, 50)`.

- [ ] **Step 5: Commit**

```bash
git add tailwind.config.js index.html src/index.css
git commit -m "feat(design): add arcade color tokens and font stack"
```

---

### Task 2: Component dùng chung — Chip và SectionHeading

**Files:**
- Create: `src/components/common/Chip.jsx`
- Create: `src/components/common/SectionHeading.jsx`

**Interfaces:**
- Consumes: token từ Task 1.
- Produces:
  - `Chip({ children })` → `<span>` mono `10.5px`, tracking `0.08em`, padding `6px 9px`, `border border-arcade-line-chip`, `text-arcade-dim`.
  - `SectionHeading({ title, meta })` → hàng flex `justify-between items-baseline flex-wrap`; `title` là `<h2>` `font-display` viết hoa `30px` tracking `-0.02em`; `meta` là `<span>` mono `12px` tracking `0.14em` `text-arcade-dim`, bỏ qua nếu không truyền.

- [ ] **Step 1: Viết `Chip.jsx`**

Component không state, không dùng `useTheme`.

- [ ] **Step 2: Viết `SectionHeading.jsx`**

`meta` là optional — khi không truyền thì không render phần tử nào cho nó.

- [ ] **Step 3: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Hai file chưa được import ở đâu nên chưa có kiểm tra mắt — Task 6 sẽ xác nhận khi dùng thật.

- [ ] **Step 4: Commit**

```bash
git add src/components/common/Chip.jsx src/components/common/SectionHeading.jsx
git commit -m "feat(ui): add Chip and SectionHeading primitives"
```

---

### Task 3: Navbar

**Files:**
- Modify: `src/components/layout/Layout.jsx`

- [ ] **Step 1: Đổi style navbar**

Giữ nguyên mảng `navLinks` (nhãn `HOME`, `PROJECTS`, `BLOGS`, `ABOUT` và các path hiện tại), giữ nguyên logic `isScrolled`, `isMenuOpen`, và `window.scrollTo` theo `location.pathname`. Chỉ đổi phần trình bày:

- Logo: bỏ gradient trên chữ `TM`, đổi thành `font-display` màu `accent` với dấu chấm màu `warm`.
- Link desktop: `font-mono`, tracking `0.14em`; active dùng `accent` thay cho `purple-400`; gạch chân active đổi từ gradient sang `bg-arcade-accent` đặc.
- Nền navbar khi cuộn: `bg-arcade-bg/80` thay `bg-[#0d1117]/80`; viền dưới `border-arcade-line`.
- Menu mobile: bỏ `rounded-xl`, dùng viền trái `4px` màu `accent` cho mục active.
- Nền trang ngoài cùng: `bg-arcade-bg text-arcade-text`.

Không thêm nút CV vào header (spec §8.7).

- [ ] **Step 2: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Mở `/`, `/projects`, `/blogs`, `/aboutme` và xác nhận ở cả 1280px lẫn 375px: không còn màu tím ở bất kỳ trạng thái nào của nav; không còn góc bo ở menu mobile; mục đang mở được đánh dấu bằng màu lime; nút toggle mobile cao ≥ 44px; cuộn xuống thì nền nav đổi sang mờ đục.

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/Layout.jsx
git commit -m "feat(nav): restyle navbar to arcade tokens"
```

---

### Task 4: Ảnh bìa và mở rộng `projects.js`

**Files:**
- Create: `public/images/covers/` (5 ảnh)
- Modify: `src/data/projects.js`

**Interfaces:**
- Produces: mỗi object trong `projects` có thêm `cover: string`, `cardDescription: string`, `chips: string[]`; và `externalUrl?: string` + `externalLabel?: string` chỉ ở hai project có link. Task 6, 9, 10 đọc các field này.

- [ ] **Step 1: Tạo 5 ảnh bìa**

Với mỗi project, chọn tay một screenshot có bố cục ngang hợp lý, crop và nén xuống `< 250KB`, lưu vào `public/images/covers/` với tên theo project (`divine-chess.jpg`, `hotdog-bush.jpg`, `strikerxr.webp`, `infinity-gunfight.jpg`, `ballsort.jpg`).

Lưu ý: BallSort và HotDog Bush chỉ có ảnh chụp dọc từ điện thoại — crop lấy phần trung tâm có nội dung, đừng ép toàn khung vào 16:7. StrikerXR chỉ có duy nhất `strikerXR1.webp`, dùng chính nó.

Không xoá ảnh gốc trong `public/images/<project>/` — `screenshots[]` ở trang chi tiết vẫn dùng.

- [ ] **Step 2: Nén `public/images/me.jpg`**

Hiện 17MB. Nén xuống `< 300KB`, giữ nguyên tên file và đường dẫn (`AboutMePage.jsx` đang trỏ tới nó).

- [ ] **Step 3: Thêm field vào `src/data/projects.js`**

Cho cả 5 project: `cover` trỏ tới ảnh ở Step 1; `cardDescription` là **một câu** nêu vai trò của mình trước (xem spec §7.5 — giữ `description` cũ nguyên vẹn cho trang chi tiết); `chips` là mảng chuỗi ngắn viết hoa, **bắt buộc có một chip platform** (spec §7.5), ví dụ Divine Chess: `['TEAM 5', '14 MONTHS', 'WEBGL · IOS · ANDROID', 'PHOTON PUN']`.

Thêm `externalUrl` + `externalLabel` cho đúng hai project: Divine Intervention Chess (`https://diinterplay.com`) và HotDog Bush (`https://play.google.com/store/apps/details?id=air.com.bigwigmedia.hotdogbush`). Ba project còn lại **không** có hai field này.

- [ ] **Step 4: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Chạy `ls -l public/images/covers/` và xác nhận cả 5 file đều `< 250KB`, `public/images/me.jpg < 300KB`. Mở `/projects` và xác nhận 5 card cũ vẫn render (chúng còn dùng `screenshots[0]`, Task 9 mới đổi) — nghĩa là chưa có gì hỏng.

- [ ] **Step 5: Commit**

```bash
git add public/images/covers src/data/projects.js public/images/me.jpg
git commit -m "feat(data): add cover images, card copy and external links to projects"
```

---

### Task 5: Hero section

**Files:**
- Modify: `src/components/home/HeroSection.jsx`

- [ ] **Step 1: Thay cột phải bằng panel PLAYER STATS**

Xoá toàn bộ khối code C# giả lập (`using UnityEngine`, `class ManhUnityDev`, …). Thay bằng một `<dl>` viền `2px border-arcade-line` nền `surface`, nhãn mono `// PLAYER STATS` màu `warm`, bốn hàng ngăn bằng `border-arcade-line-soft`: `EXPERIENCE` / `2 YRS`, `SHIPPED` / `5 TITLES`, `ENGINE` / `UNITY / C#` (giá trị màu `accent`), `PLATFORMS` / `iOS · Android · WebGL · Quest · PC`.

- [ ] **Step 2: Viết lại cột trái**

Theo spec §7.5:
- Dòng eyebrow mono màu `accent`: `UNITY GAMEPLAY PROGRAMMER — HANOI, VIETNAM`.
- H1 `font-display` viết hoa, rút còn tên riêng trên hai dòng, cỡ `82px` ở desktop và **tối đa `44px` ở dưới `640px`**.
- Một câu bio dưới H1, `text-arcade-muted`, giới hạn `max-w-[30em]`.
- Giữ nguyên 4 social icon và link `mailto:` hiện có; giữ nút tải CV trỏ `/cv/Nguyen_Tien_Manh_CV.pdf`.
- Nút chính đổi nhãn thành `▸ SELECT PROJECT`, nền `warm`, chữ `on-accent`; giữ nguyên hành vi cuộn tới `#contact-footer` cho nút phụ `GET IN TOUCH`.

- [ ] **Step 3: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Mở `/`:
- Ở **1280px**: không còn khối code C#; panel PLAYER STATS hiện đủ 4 hàng; H1 nằm trên hai dòng, không tràn.
- Ở **375px** (Review Focus 2): H1 **không** vượt quá chiều rộng màn hình và không đẩy ra thanh cuộn ngang; panel stats xuống dưới cột trái; hai nút xuống dòng chứ không bị cắt; mọi nút cao ≥ 44px.

- [ ] **Step 4: Commit**

```bash
git add src/components/home/HeroSection.jsx
git commit -m "feat(home): rebuild hero with PLAYER STATS panel"
```

---

### Task 6: Grid SELECT A PROJECT

**Files:**
- Modify: `src/components/home/ProjectHighlights.jsx`

**Interfaces:**
- Consumes: `projects` từ `src/data/projects.js` (Task 4); `Chip`, `SectionHeading` (Task 2).

- [ ] **Step 1: Bỏ mảng hardcode, đọc từ `projects.js`**

Xoá hoàn toàn mảng `featuredProjects` nội bộ (cùng field `gradient`, `genre`, `isInternal` của nó) và `import { projects }` thay vào. Hiển thị **cả 5** project.

- [ ] **Step 2: Dựng lại grid**

`SectionHeading` với `title="SELECT A PROJECT"` và `meta="05 ENTRIES"`. Grid `repeat(3, minmax(0, 1fr))` gap `18px`; card đầu `grid-column: span 2` với ảnh tỉ lệ `16/7`, bốn card sau tỉ lệ `4/3`. Mỗi card: `cover`, tên `font-display`, số thứ tự mono màu `warm`, `cardDescription`, và dải `Chip` dựng từ `project.chips`.

Card dẫn tới `/projects/${project.id}`. **Chỉ khi** `project.externalUrl` tồn tại thì mới render thêm một `<a>` riêng (có `target="_blank" rel="noopener noreferrer"`, `aria-label` từ `externalLabel`, và `stopPropagation` để không nuốt điều hướng của card) — ba project không có field này phải không render gì thêm (Review Focus 1).

Giữ nguyên logic carousel mobile đang có (`scrollContainerRef`, touch handler, dot indicator), chỉ đổi style; bỏ nút "View All Projects" (spec §8.11).

- [ ] **Step 3: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Mở `/`:
- Ở **1280px**: đủ 5 card; card đầu rộng gấp đôi; mỗi card có ít nhất một chip platform; Divine Chess và HotDog Bush có icon link ngoài, ba card còn lại **không có** (Review Focus 1); bấm icon link ngoài mở tab mới mà **không** điều hướng sang trang chi tiết; bấm vùng còn lại của card thì vào `/projects/<id>`.
- Ở **375px** (Review Focus 2): dải chip xuống dòng, không tràn ngang; carousel vuốt được; không có thanh cuộn ngang ở cấp trang.

- [ ] **Step 4: Commit**

```bash
git add src/components/home/ProjectHighlights.jsx
git commit -m "feat(home): rebuild project grid from projects.js"
```

---

### Task 7: Dải Systems & tools

**Files:**
- Create: `src/components/home/SystemsAndTools.jsx`
- Modify: `src/pages/HomePage.jsx`

- [ ] **Step 1: Viết `SystemsAndTools.jsx`**

Không nhận prop. Bốn ô trong grid `repeat(4, minmax(0, 1fr))`, mỗi ô nền `surface`, viền `2px border-arcade-line` và viền trái `6px` màu `accent`, chứa một icon SVG nét (`aria-hidden="true"`), tiêu đề `font-display` và một câu mô tả. Bốn mục và nội dung lấy đúng từ spec §7.4: Behaviour-tree AI, Netcode NPC sync, CSV level generator, Object pooling. Dùng `SectionHeading` cho tiêu đề `SYSTEMS & TOOLS`.

- [ ] **Step 2: Gắn vào HomePage**

Trong `src/pages/HomePage.jsx`, chèn `<SystemsAndTools />` ngay sau `<ProjectHighlights />`. Giữ nguyên dòng `{/*<AboutMe />*/}` đang comment (code chết, task khác lo).

- [ ] **Step 3: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Mở `/` và xác nhận: dải 4 ô hiện ngay dưới grid project ở 1280px; ở 375px bốn ô xếp dọc, chữ không bị cắt.

- [ ] **Step 4: Commit**

```bash
git add src/components/home/SystemsAndTools.jsx src/pages/HomePage.jsx
git commit -m "feat(home): add systems and tools section"
```

---

### Task 8: Ba section còn lại của trang chủ

**Files:**
- Modify: `src/components/home/BlogPreview.jsx`
- Modify: `src/components/home/TechStack.jsx`
- Modify: `src/components/home/ContactFooter.jsx`

- [ ] **Step 1: `BlogPreview.jsx`**

Giữ nguyên cấu trúc carousel và logic điều hướng tới `/blogs/${blog.slug}`. Đổi tiêu đề sang `SectionHeading`, bỏ gradient chữ; card đổi sang viền vuông `2px`; tag đổi sang `Chip`.

- [ ] **Step 2: `TechStack.jsx`**

Giữ nguyên **3 nhóm đang render** — để nguyên khối `Databases` đang bị comment `/* */`, không khôi phục (spec §8.4). Đổi tiêu đề sang `SectionHeading` không gradient, nhãn nhóm sang mono, bỏ bo góc và đổ bóng ở ô icon.

- [ ] **Step 3: `ContactFooter.jsx`**

Giữ nguyên mảng `socialLinks` và `id="contact-footer"` (hero cuộn tới đây). Bỏ gradient tiêu đề, đổi viền vuông, dòng copyright sang mono.

- [ ] **Step 4: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Mở `/` và xác nhận ở 1280px lẫn 375px: không còn gradient ở ba section này; Tech Stack hiện đúng **3 nhóm / 13 icon**; nút "Contact Me" ở hero vẫn cuộn xuống đúng footer; 4 link social vẫn mở đúng đích.

- [ ] **Step 5: Commit**

```bash
git add src/components/home/BlogPreview.jsx src/components/home/TechStack.jsx src/components/home/ContactFooter.jsx
git commit -m "feat(home): restyle blog preview, tech stack and footer"
```

---

### Task 9: Trang danh sách project

**Files:**
- Modify: `src/components/projects/ProjectCard.jsx`
- Modify: `src/pages/ProjectsPage.jsx`

- [ ] **Step 1: Dựng lại `ProjectCard.jsx`**

Giữ chữ ký `ProjectCard({ project, onClick })`. Đổi nguồn ảnh từ `project.screenshots[0]` sang `project.cover`. Dùng `Chip` cho `project.chips`. Viền vuông `2px`, hover đổi viền sang `accent`. Render link ngoài theo đúng quy tắc ở Task 6 Step 2 — chỉ khi `externalUrl` tồn tại.

- [ ] **Step 2: Đổi style `ProjectsPage.jsx`**

Tiêu đề `My Projects` sang `font-display`, nền sang `bg-arcade-bg`, bỏ gradient nền. Giữ nguyên `navigate(\`/projects/${project.id}\`)`.

- [ ] **Step 3: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Mở `/projects`:
- Ở **1280px**: 5 card dùng ảnh từ `covers/` (kiểm trong tab Network — không có file nào > 250KB); chip hiện đủ; hover đổi màu viền.
- Ở **375px** (Review Focus 2): card xếp dọc, chip xuống dòng, không tràn ngang.

- [ ] **Step 4: Commit**

```bash
git add src/components/projects/ProjectCard.jsx src/pages/ProjectsPage.jsx
git commit -m "feat(projects): restyle project list and cards"
```

---

### Task 10: Trang chi tiết project

**Files:**
- Modify: `src/components/projects/ProjectDetail.jsx`

- [ ] **Step 1: Thêm khối metadata đầu trang**

Ngay dưới tiêu đề và `description`, thêm một khối viền `2px` chứa đúng ba field đang tồn tại: `teamSize`, `duration`, `platform` (spec §8.8 — **không** thêm `role` hay `engine`). Khối này **thay thế** ba mục tương ứng hiện nằm trong "Project Overview"; xoá chúng khỏi chỗ cũ, không để trùng lặp.

- [ ] **Step 2: Đổi style phần còn lại**

Các section Main Responsibilities / Game Features / Game Technology giữ nguyên nội dung, đổi sang viền vuông và nhãn mono; tên section dùng `SectionHeading`. Design pattern và technologies hiển thị bằng `Chip`. Giữ nguyên `renderScreenshots()` và cơ chế `screenshotColumns`, giữ nguyên `getYouTubeEmbedUrl()` không sửa logic. Nếu có `externalUrl`, thêm một nút link ngoài ở đầu trang.

- [ ] **Step 3: Đổi style màn Not Found**

Nhánh `if (!project)` hiện trả về màn "Project Not Found" còn dùng màu cũ — đổi sang token mới, nút "Back to Projects" theo kiểu nút đặc.

- [ ] **Step 4: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Mở lần lượt:
- `/projects/1` — khối metadata hiện đủ ba dòng; **không** có dòng team/duration/platform nào lặp lại bên trong Overview; video Drive vẫn nhúng được; có nút link ngoài.
- `/projects/3` (StrikerXR, Review Focus 1 + 5) — **không** có nút link ngoài; **không** có khung video rỗng (`videoUrl` là chuỗi rỗng); grid screenshot chỉ một ảnh vẫn hiển thị bình thường, không vỡ.
- `/projects/999` (Review Focus 3) — màn "Project Not Found" dùng màu mới, không còn tím; nút quay lại hoạt động.
- Ở **375px**: khối metadata xếp dọc, chip xuống dòng.

- [ ] **Step 5: Commit**

```bash
git add src/components/projects/ProjectDetail.jsx
git commit -m "feat(projects): add metadata block and restyle detail page"
```

---

### Task 11: Trang danh sách blog

**Files:**
- Modify: `src/components/blogs/BlogCard.jsx`
- Modify: `src/pages/BlogPage.jsx`

- [ ] **Step 1: Đổi style `BlogCard.jsx`**

Giữ chữ ký `BlogCard({ post, onClick, showYear })` và logic tách `day` / `month` đang có. Mốc năm (`showYear`) đổi sang `font-display` cỡ lớn màu `warm`. Card viền vuông `2px`, tag dùng `Chip`.

- [ ] **Step 2: Đổi style `BlogPage.jsx`**

Tiêu đề sang `font-display`, nền `bg-arcade-bg`, bỏ gradient. Giữ nguyên logic sắp xếp theo `publishedAt` và `yearMap`.

- [ ] **Step 3: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Mở `/blogs` và xác nhận: ba bài hiện đúng thứ tự mới nhất trước; mốc năm `2025` và `2024` mỗi năm hiện đúng một lần; bấm card vào đúng `/blogs/<slug>`; ở 375px không tràn ngang.

- [ ] **Step 4: Commit**

```bash
git add src/components/blogs/BlogCard.jsx src/pages/BlogPage.jsx
git commit -m "feat(blog): restyle blog list and cards"
```

---

### Task 12: Trang bài viết và parser markdown

**Files:**
- Modify: `src/hook/parseMarkdown.js`
- Modify: `src/components/blogs/BlogDetail.jsx`

- [ ] **Step 1: Đổi chuỗi class trong `parseMarkdown.js`**

Parser tự viết này nhúng class Tailwind thẳng vào chuỗi HTML nó sinh ra. Đổi từng chỗ sang token mới, bỏ mọi `rounded-*`:

| Dòng | Thẻ | Đổi gì |
|---|---|---|
| 16 | `img` | bỏ `rounded-lg` |
| 32 | `code` inline | `bg-gray-800 text-purple-300` → nền `surface`, chữ `accent`; bỏ `rounded`; `font-mono` |
| 33 | `strong` | `text-white` → `text-arcade-text` |
| 85 | `pre` / `code` block | `bg-gray-900` → `surface`, `text-green-400` → `accent`; bỏ `rounded-lg`; thêm `border border-arcade-line` |
| 147 | `table` | `border-gray-800` → `border-arcade-line`; bỏ `rounded-lg` |
| 168 / 174 / 180 | `h3` / `h2` / `h1` | `text-white` → `text-arcade-text`, thêm `font-display`; giữ nguyên `id`, `scroll-mt-24` và cỡ chữ `em` |
| 199 / 240 | `p` | `text-gray-300` → `text-arcade-muted` |
| 211 | `ul` | `text-gray-300` → `text-arcade-muted` |

**Không** đổi logic sinh slug ở cả `parseMarkdown` và `extractHeadings` — hai hàm này sinh slug độc lập và phải tiếp tục khớp nhau, nếu không TOC sẽ hỏng.

**Không** thêm hỗ trợ `blockquote` hay `h4` (spec §7.3 — ngoài phạm vi).

- [ ] **Step 2: Đổi style `BlogDetail.jsx`**

Panel TOC và nút đổi cỡ chữ giữ nguyên chức năng (`showTOC`, `fontSize`, `IntersectionObserver` theo dõi `activeId`), đổi sang viền vuông và nhãn mono. Màn "Blog Post Not Found" đổi sang token mới.

- [ ] **Step 3: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Mở `/blogs/unity-object-pooling-pattern`:
- Khối code hiện nền tối viền vuông, chữ lime, không bo góc.
- TOC bên cạnh liệt kê đúng các heading; bấm một mục cuộn tới đúng heading đó (chứng minh slug vẫn khớp).
- Nút đổi cỡ chữ vẫn đổi được cỡ.
- Mở `/blogs/ctdl-sort-1` — bảng markdown render đúng, viền vuông.
- **Review Focus 4**: tìm trong ba file `.md` đang dùng xem có dòng nào bắt đầu bằng `>` hoặc `####`; nếu có, xác nhận nó hiện ra dạng chữ thô nhưng **không** phá layout hay tràn ngang. Nếu không file nào có, ghi lại là không áp dụng.
- **Review Focus 3**: mở `/blogs/khong-ton-tai` — màn "Blog Post Not Found" dùng màu mới.

- [ ] **Step 4: Commit**

```bash
git add src/hook/parseMarkdown.js src/components/blogs/BlogDetail.jsx
git commit -m "feat(blog): restyle markdown output and article page"
```

---

### Task 13: Trang About

**Files:**
- Modify: `src/pages/AboutMePage.jsx`

- [ ] **Step 1: Đổi style trang**

Giữ nguyên nội dung `growthJourney`, `currentFocus` và hai đoạn intro. Đổi: nền sang `bg-arcade-bg`; tiêu đề `About Me` sang `font-display` bỏ gradient; chấm mốc timeline từ tròn sang vuông; năm dùng màu `warm`; khối ảnh xếp chồng bỏ bo góc, giữ nguyên bố cục nghiêng.

Không sửa lỗi `useState(0)` thiếu setter ở khối ảnh (spec §9 — lỗi đã biết, không thuộc phạm vi).

- [ ] **Step 2: Kiểm chứng**

`npm run lint` và `npm run build` sạch. Mở `/aboutme` và xác nhận: không còn gradient; timeline 4 mốc hiện đủ với năm màu cam; ảnh `me.jpg` tải < 300KB (tab Network); ở 375px hai cột xếp dọc, chữ không bị cắt.

- [ ] **Step 3: Commit**

```bash
git add src/pages/AboutMePage.jsx
git commit -m "feat(about): restyle about page to arcade tokens"
```

---

## Kiểm tra cuối, sau Task 13

- [ ] **Quét sót:** `grep -rn "gradient\|rounded-\|purple-\|cyan-\|#0d1117" src --include=*.jsx` — mọi kết quả còn lại phải nằm trong file thuộc diện code chết (`Header.jsx`, `NavButton.jsx`, `home/AboutMe.jsx`) hoặc trong nhánh light của ternary. Bất kỳ chỗ nào khác là sót.
- [ ] **Ngân sách tải:** mở `/` với cache trống, tổng transfer `< 1MB`.
- [ ] **Sáu trang ở 375px:** `/`, `/projects`, `/projects/1`, `/blogs`, `/blogs/unity-object-pooling-pattern`, `/aboutme` — không trang nào có thanh cuộn ngang.
