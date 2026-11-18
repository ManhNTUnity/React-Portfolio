# Thêm project EggHeist vào portfolio — design (small change)

Ngày: 2026-11-18

## Ý định và lý do

Thêm *Egg Snatchers: Animal Run* (repo `EggHeist`) vào portfolio như project thứ 6.
Lý do: liệt kê những dự án đã từng làm. **Ngang hàng** với 5 project đang có — không
làm nổi bật hơn, không mở rộng schema.

Nguồn nội dung: `D:\Manh\UnityProjects\EggHeist\docs\2026-11-18-tong-hop-ky-thuat-egg-heist.md`

## Goals

- Một entry mới trong `src/data/projects.js` (`id: 6`), đúng 14 field của schema hiện tại.
- Độ dài nội dung tương đương các entry khác (3–5 bullet mỗi mảng).
- Hiện đúng trên `/projects` và `/projects/6` mà không sửa component nào.

## Non-goals

- Không thêm vào carousel `ProjectHighlights.jsx` ở trang chủ.
- Không mở rộng schema (không thêm field mới như `metrics`, `highlights`...).
- Không sửa `en.json` / `vi.json` — dữ liệu project không đi qua i18n.
- Không viết blog post kèm theo.

## Anti-goals

- Entry dài gấp đôi các project khác, khiến nó trông như project chính → trái ý anh.
- Card bị ảnh vỡ vì `screenshots[0]` trống (`ProjectCard.jsx:19` dùng field này làm thumbnail).

## Ràng buộc

- `ProjectCard.jsx:19` đọc `project.screenshots[0]` → **phải có tối thiểu 1 ảnh**.
- `ProjectDetail.jsx` tra project bằng `parseInt(id)` → `id` phải là số, kế tiếp là 6.
- `videoUrl` được phép rỗng (StrikerXR đang `""`).
- Ảnh nằm trong `public/images/<slug>/`, đường dẫn trong data bắt đầu bằng `/images/`.

## Approaches đã cân nhắc

| Cách | Đánh đổi | Kết luận |
|---|---|---|
| **A. Thêm 1 object vào `projects.js`, giữ nguyên schema** | Nén nội dung kỹ thuật dày của doc xuống 3–5 bullet | **Chọn.** Đúng yêu cầu "ngang hàng", không sửa code component |
| B. Mở rộng schema (thêm `metrics`, `technicalHighlights`) để chứa số đo tối ưu | Phải sửa `ProjectDetail.jsx` + locale; làm entry này nổi hơn 5 cái kia | Loại — trái ý "chỉ show ra như các dự án khác" |
| C. Thêm cả vào carousel trang chủ | Carousel chỉ có 3 slot, phải đẩy một project khác ra | Loại — 2/5 project hiện tại cũng không ở carousel |

## Nội dung entry (quyết định)

```js
{
    id: 6,
    title: "Egg Snatchers: Animal Run",
    year: "2026",
    description: "A 3D mobile game where players build speed on treadmills, steal eggs
        from boss-guarded nests across six biome maps, and hatch them into coin-generating
        pets. Built from scratch in four weeks.",

    mainTasks: [
        "Built the entire core gameplay loop from scratch: egg/pet data core, nest
         stealing, egg carrying, real-time incubation, pet coin income, and nest-guarding
         bosses.",
        "Developed 4 self-playing NPC agents with a weighted-scoring decision brain
         (14 task types, personality and mood traits) that play by the same rules as the
         player.",
        "Optimized mobile rendering from 412 down to 151 batches by baking per-face colors
         into mesh vertex colors via a custom editor tool and shader.",
        "Implemented an 11-language localization system with CSV-driven translation tables
         and static CJK font atlases generated from the translation sheet.",
        "Wrote 16 custom shaders and 6 Unity editor tools, plus an on-device performance
         overlay for profiling on real hardware."
    ],
    teamSize: "1",
    duration: "4 weeks (October 2026 - November 2026)",
    platform: "Android, iOS",

    features: [
        "Egg Stealing & Boss Chases",
        "Real-time Egg Incubation",
        "Self-playing NPC Opponents",
        "Idle Pet Income & Fusion",
        "11-language Localization"
    ],
    technologies: [
        "Unity 6, C#, URP",
        "Cinemachine, Input System, DOTween",
        "AppLovin MAX, Google AdMob",
        "Firebase, Adjust, Facebook SDK"
    ],
    designPatterns: [
        "Observer (ScriptableObject Event Channels)",
        "Service Facade",
        "Object Pooling",
        "State Machine",
        "Singleton"
    ],

    videoUrl: "",            // chờ anh cấp, để rỗng nếu không có
    screenshotColumns: 2,    // ảnh mobile dọc, giống BallSortPuzzle
    screenshots: [
        "/images/eggheist/eggheist1.png",
        // ... theo số ảnh anh cấp
    ]
}
```

## Cần anh bổ sung

1. **Ảnh gameplay** → `public/images/eggheist/`. Bắt buộc tối thiểu 1 ảnh. Trong repo
   EggHeist chỉ có ảnh debug (`Assets/Screenshots/coop_check.png`, `endcard_stolen.png`),
   không dùng làm ảnh portfolio được.
2. **Link video** (Drive hoặc YouTube) — hoặc xác nhận để rỗng.
3. **Team size** — doc không ghi. Tôi để `"1"`; nếu có Art/Design riêng thì anh sửa lại.

## Phần để người làm tự quyết

- Thứ tự ảnh trong mảng `screenshots`.
- `screenshotColumns` đổi sang 1 nếu ảnh thực tế là ảnh ngang.
