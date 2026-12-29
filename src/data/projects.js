export const projects = [
    {
        id: 6,
        title: "Egg Snatchers: Animal Run",
        year: "2026",
        description: "A 3D mobile game where players build speed on treadmills, steal eggs from boss-guarded nests across six biome maps, and hatch them into coin-generating pets. Built from scratch in four weeks.",

        mainTasks: [
            "Built the core gameplay loop from scratch: egg stealing, carrying, incubation, pet income, and nest-guarding bosses.",
            "Developed 4 self-playing NPC agents with a weighted-scoring decision brain and per-agent personality traits.",
            "Optimized mobile rendering by cutting draw-call batches with a custom vertex-color baking tool and shader."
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

        // TODO: Cập nhật link video YouTube hoặc Google Drive tại đây
        videoUrl: "",

        screenshotColumns: 1,
        screenshots: [
            "/images/eggheist/eggheist1.jpg",
            "/images/eggheist/eggheist2.jpg",
            "/images/eggheist/eggheist3.jpg",
            "/images/eggheist/eggheist4.jpg",
            "/images/eggheist/eggheist5.jpg",
            "/images/eggheist/eggheist6.jpg",
            "/images/eggheist/eggheist7.jpg",
            "/images/eggheist/eggheist8.jpg",
        ]
    },
    {
        id: 7,
        title: "Chicken Prankster: Farm Chaos",
        year: "2026",
        description: "A first-person 3D sandbox prank game on Android where players control a mischievous chicken in an open farm, using physics-based items and wacky weapons to prank reactive NPCs, complete missions, and play in-world minigames.",

        mainTasks: [
            "Developed the NPC AI system for diverse human and animal characters with custom NavMesh pathfinding and ragdoll recovery.",
            "Built the core prank gameplay loop, including missions, interactable props, special-effect weapons, Gacha economy, and in-world minigames.",
            "Optimized mobile rendering performance, resolved device ANR issues, and reduced build size using custom Editor tools.",
            "Integrated multi-network ad mediation, in-game 3D ads, and Firebase analytics."
        ],
        teamSize: "2",
        duration: "3.5 months (June 2026 - October 2026)",
        platform: "Android",

        features: [
            "Sandbox Prank & Mission System",
            "Reactive NPC AI & Ragdoll Physics",
            "Wacky Weapons & Gacha Progression",
            "In-world Arcade Minigames",
            "Multi-language Localization"
        ],
        technologies: [
            "Unity, C#, URP, VContainer, UniTask",
            "NavMesh, Cinemachine, DOTween, Spine",
            "Unity Localization, Addressables",
            "AppLovin MAX, Google AdMob, Adverty, Firebase, Adjust"
        ],
        designPatterns: [
            "Dependency Injection",
            "State Machine & Strategy",
            "Observer",
            "Object Pooling"
        ],

        // TODO: Cập nhật link video YouTube hoặc Google Drive tại đây
        videoUrl: "",

        screenshotColumns: 1,
        screenshots: [
            "/images/chicken-prankster/chicken-prankster1.jpg",
            "/images/chicken-prankster/chicken-prankster2.jpg",
            "/images/chicken-prankster/chicken-prankster3.jpg",
            "/images/chicken-prankster/chicken-prankster4.jpg",
            "/images/chicken-prankster/chicken-prankster5.jpg",
            "/images/chicken-prankster/chicken-prankster6.jpg",
            "/images/chicken-prankster/chicken-prankster7.jpg"
        ]
    },
    {
        id: 1,
        title: "Divine Intervention Chess",
        year: "2024 - 2025",
        description: "A multi-platform chess game featuring engaging puzzle modes, a comprehensive shop system, and cross-platform deployment.",

        mainTasks: [
            "Contributed to building UI components including Home, Profile, Shop, Gameplay, and Puzzle Leaderboard screens.",
            "Implemented core logic and mechanics for the Puzzle mode.",
            "Collaborated with the team to debug and troubleshoot complex gameplay mechanics.",
            "Built and deployed game versions for WebGL (AWS hosting), Android, and iOS platforms."
        ],
        teamSize: "5",
        duration: "14 months (September 2024 - November 2025)",
        platform: "WebGL, Android, iOS",

        features: [
            "Puzzle Mode & Leaderboards",
            "Multi-platform Authentication",
            "Cross-platform Support",
            "Shop & Profile Systems"
        ],
        technologies: [
            "Unity, C#",
            "Photon PUN",
            "Facebook Auth, Google Auth, Apple Auth",
            "PlayFab"
        ],
        designPatterns: [
            "Singleton",
            "Object Pooling",
            "Observer",
            "Factory",
            "Strategy"
        ],

        // TODO: Cập nhật link video YouTube hoặc Google Drive tại đây
        videoUrl: "https://drive.google.com/file/d/19dlTtcWri3lR-pSK03DsY9w4BfiUBQ1u/view?usp=sharing",

        screenshotColumns: 1, // Hoặc 2, tùy thuộc vào kích thước ảnh bạn muốn hiển thị
        screenshots: [
            // TODO: Thêm đường dẫn ảnh thực tế của game tại đây
             "/images/divine-chess/divine-chess1.jpg",
             "/images/divine-chess/divine-chess2.PNG",
             "/images/divine-chess/divine-chess3.PNG",
             "/images/divine-chess/divine-chess4.PNG",
             "/images/divine-chess/divine-chess5.PNG",
             "/images/divine-chess/divine-chess8.PNG",
             "/images/divine-chess/divine-chess9.PNG"
        ]
    },
    {
        id: 2,
        title: "HotDog Bush",
        year: "2025",
        description: "A classic time-management arcade game where players cook and serve hotdogs to customers. Optimized and maintained for modern mobile devices.",

        mainTasks: [
            "Investigated and resolved existing in-game issues to improve overall stability and user experience.",
            "Integrated the IVMetrics plugin for tracking and analytics purposes.",
            "Collaborated with team members to identify bugs, reproduce issues, and deliver timely fixes."
        ],
        teamSize: "1",
        duration: "3 months (July 2025 - October 2025)",
        platform: "Android, iOS",

        features: [
            "Time-management gameplay",
            "Resource and customer management",
            "In-App Purchases (IAP)",
            "Analytics Tracking"
        ],
        technologies: [
            "Unity, C#",
            "In-App Purchases (IAP)",
            "AppLovin",
            "IVMetrics"
        ],
        designPatterns: [
            // Cập nhật design pattern nếu có
            "Observer",
            "Singleton"
        ],

        // TODO: Cập nhật link video YouTube hoặc Google Drive tại đây
        videoUrl: "https://drive.google.com/file/d/1lda8GxibuT5ZXV1Xpl2tpAePHi-JMnkm/view?usp=sharing",

        screenshotColumns: 1,
        screenshots: [
            // TODO: Thêm đường dẫn ảnh thực tế của game tại đây
            "/images/hotdog-bush/hotdog-bush1.PNG",
            "/images/hotdog-bush/hotdog-bush2.PNG",
            "/images/hotdog-bush/hotdog-bush3.PNG",
            "/images/hotdog-bush/hotdog-bush4.PNG",
            "/images/hotdog-bush/hotdog-bush5.PNG"
        ]
    },
    {
        id: 3,
        title: "StrikerXR",
        year: "2026",
        description: "The Mixed Reality project was developed during my time working at Viettel High Tech (VHT). " +
            "Due to military security reasons, I cannot publicly share images and source code. " +
            "My main responsibilities focused on building AI logic for NPCs, managing State, and synchronizing Multiplayer (Netcode NGO) to ensure consistency in the network environment.",

        mainTasks: [
            "Developed NPC systems, including AI behavior logic and state management.",
            "Implemented multiplayer synchronization for NPCs using Netcode for GameObjects.",
            "Ensured consistent NPC behavior and interactions across networked sessions in a Mixed Reality environment."
        ],
        teamSize: "3",
        duration: "3 months (February 2026 - May 2026)",
        platform: "Meta Quest (XR / MR)",

        features: [
            "Mixed Reality (MR) Environment",
            "Synchronized AI Behaviors",
            "Multiplayer Networking"
        ],
        technologies: [
            "Unity XR",
            "C#",
            "Netcode for GameObjects",
            "MetaXR SDK"
        ],
        designPatterns: [
            "State Machine / Behavior Tree",
            "Singleton",
            "Observer"
        ],

        // TODO: Cập nhật link video YouTube hoặc Google Drive tại đây
        videoUrl: "",

        screenshotColumns: 1,
        screenshots: [
            // TODO: Thêm đường dẫn ảnh thực tế của game tại đây
            "/images/strikerXR/strikerXR1.webp",
            // "/images/strikerxr/screenshot2.png"
        ]
    },
    {
        id: 4,
        title: "Infinity-Gunfight",
        year: "2025",
        description: "A 2D top-down shooter game focusing on scalable AI behavior and collaborative team development.",

        mainTasks: [
            "Developed Enemy AI systems using Behavior Tree architecture, enabling scalable and modular behavior design.",
            "Mentored team members and provided technical guidance across multiple gameplay features.",
            "Assisted in task planning and work distribution to ensure efficient development progress.",
            "Supported team members in resolving technical issues and improving code quality."
        ],
        teamSize: "4 (Team Lead Support)",
        duration: "2 months (October 2025 - December 2025)",
        platform: "PC",

        features: [
            "Behavior Tree AI",
            "Shooter Mechanics",
            "Task Management & Team Collaboration"
        ],
        technologies: [
            "Unity",
            "C#"
        ],
        designPatterns: [
            "Behavior Tree",
            "Singleton",
            "State Pattern"
        ],

        // TODO: Cập nhật link video nếu có
        videoUrl: "https://drive.google.com/file/d/1r3KbD03P1XsYWJifljIDIUWyvDE1vKlU/view?usp=sharing",

        screenshotColumns: 1,
        screenshots: [
            // TODO: Thêm đường dẫn ảnh
            "/images/infinity-gunfight/infinity-gunfight1.png",
            "/images/infinity-gunfight/infinity-gunfight9.png",
            "/images/infinity-gunfight/infinity-gunfight4.png",
            "/images/infinity-gunfight/infinity-gunfight5.png",
            "/images/infinity-gunfight/infinity-gunfight6.png",
            "/images/infinity-gunfight/infinity-gunfight8.png",
            "/images/infinity-gunfight/infinity-gunfight2.png",
            "/images/infinity-gunfight/infinity-gunfight3.png",
        ]
    },
    {
        id: 5,
        title: "BallSortPuzzle",
        year: "2025",
        description: "A casual puzzle game featuring custom level-generation tools and integrated monetization features.",

        mainTasks: [
            "Implemented core game logic and user interactions for a puzzle game.",
            "Built a custom CSV-parsing tool to auto-generate and manage levels efficiently.",
            "Integrated monetization features using AdMob and Unity IAP SDKs."
        ],
        teamSize: "1",
        duration: "1 month (June 2025 - July 2025)",
        platform: "Android, iOS",

        features: [
            "CSV-based Level Generation",
            "Puzzle Interactions",
            "In-App Purchases (IAP)",
            "Ad Integration"
        ],
        technologies: [
            "Unity",
            "C#",
            "Google AdMob",
            "Unity IAP"
        ],
        designPatterns: [
            "Singleton",
            "Factory"
        ],

        // TODO: Cập nhật link video nếu có
        videoUrl: "https://drive.google.com/file/d/1QpoUXRpAFPMiZ72uGD7SsVBHzGVz2Rs4/view?usp=sharing",

        screenshotColumns: 2,
        screenshots: [
            // TODO: Thêm đường dẫn ảnh
            "/images/ballsort/ballsort5.jpg",
            "/images/ballsort/ballsort11.jpg",
            "/images/ballsort/ballsort7.jpg",
            "/images/ballsort/ballsort8.jpg",
            "/images/ballsort/ballsort9.jpg",
            "/images/ballsort/ballsort10.jpg",
            "/images/ballsort/ballsort1.jpg",
            "/images/ballsort/ballsort2.jpg",
            "/images/ballsort/ballsort3.jpg",
            "/images/ballsort/ballsort4.jpg",
        ]
    }
];