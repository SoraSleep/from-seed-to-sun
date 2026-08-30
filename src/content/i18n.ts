export type Locale = "en" | "zh" | "vi";

export const LOCALES: { id: Locale; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "zh", label: "中" },
  { id: "vi", label: "VI" },
];

type ChapterCopy = {
  title: string;
  line: string;
  body: string;
  secondary?: string;
  items?: string[];
  stats?: { k: string; v: string }[];
};

type Dict = {
  sound: string;
  mute: string;
  scroll: string;
  close: string;
  archive: string;
  archiveTitle: string;
  contactTitle: string;
  contactBody: string;
  collaborate: string;
  explore: string;
  chapters: Record<string, ChapterCopy>;
};

export const COPY: Record<Locale, Dict> = {
  en: {
    sound: "Sound",
    mute: "Mute",
    scroll: "Scroll to continue",
    close: "Close",
    archive: "Archive",
    archiveTitle: "The work",
    contactTitle: "Start a collaboration",
    contactBody: "For visual production, systems, music worlds, or direction — write with a short brief.",
    collaborate: "Start a Collaboration",
    explore: "Explore the Work",
    chapters: {
      seed: {
        title: "The Seed",
        line: "Every great form begins unseen.",
        body: "Trần Quyết Thắng — SoraSleep. Creative technologist, AI visual artist, music producer, solo builder.",
      },
      roots: {
        title: "First Roots",
        line: "I learned by building, breaking and rebuilding.",
        body: "Self-taught foundations: the invisible work beneath every image.",
        items: ["Generative AI", "Stable Diffusion", "ComfyUI", "LoRA Training", "Model Fine-Tuning"],
      },
      trunk: {
        title: "The Trunk",
        line: "Years of experiments became a working practice.",
        body: "Freelance AI production, commercial visuals, character consistency, music-video worlds.",
        stats: [
          { k: "10M+", v: "AI usages" },
          { k: "500+", v: "projects" },
          { k: "200+", v: "models & LoRAs" },
          { k: "100+", v: "AI commercials" },
        ],
      },
      storm: {
        title: "The Storm",
        line: "Some seasons took more than they gave.",
        secondary: "But every failed attempt left behind a method.",
        body: "Broken workflows. Unstable models. Failed prototypes. Rebuilding from the first stone.",
      },
      scar: {
        title: "The Scar",
        line: "Every scar became part of the shape that remained.",
        body: "Build deeply. Refine endlessly. Keep moving.",
      },
      canopy: {
        title: "The Canopy",
        line: "One source. Five worlds of sound.",
        body: "SoraSleep · Noir · Dream · Lyra · Warborn.",
      },
      water: {
        title: "Deep Water",
        line: "Beneath the surface, another world was moving.",
        body: "Music, cinematic stills, Nubo & Nubi, character design — imagination as a second current.",
      },
      shelter: {
        title: "The Shelter",
        line: "What survives long enough eventually becomes shelter.",
        body: "AI visual production. Systems. Creative tools. Direction.",
      },
      season: {
        title: "The Next Season",
        line: "I did not return to who I was. I built someone stronger from what remained.",
        secondary: "The tree is not finished. It is still becoming.",
        body: "A practice where AI, visual art, music and tools grow from the same root.",
      },
    },
  },
  zh: {
    sound: "声音",
    mute: "静音",
    scroll: "滚动继续",
    close: "关闭",
    archive: "作品库",
    archiveTitle: "作品",
    contactTitle: "开始合作",
    contactBody: "视觉制作、系统、音乐世界或创意方向——请附上简短说明。",
    collaborate: "开始合作",
    explore: "查看作品",
    chapters: {
      seed: {
        title: "种子",
        line: "伟大的形状，都从看不见的地方开始。",
        body: "陈决胜 — SoraSleep。创意技术、AI 视觉、音乐制作、独立构建者。",
      },
      roots: {
        title: "初根",
        line: "我以搭建、拆毁、再搭建来学习。",
        body: "自学的根基：每一张图像底下看不见的工作。",
        items: ["生成式 AI", "Stable Diffusion", "ComfyUI", "LoRA 训练", "模型微调"],
      },
      trunk: {
        title: "树干",
        line: "多年的实验，变成一套能运转的方法。",
        body: "自由职业 AI 制作、商业视觉、角色一致性、音乐影像世界。",
        stats: [
          { k: "10M+", v: "AI 使用" },
          { k: "500+", v: "项目" },
          { k: "200+", v: "模型与 LoRA" },
          { k: "100+", v: "AI 广告" },
        ],
      },
      storm: {
        title: "风暴",
        line: "有些季节索取得比给予更多。",
        secondary: "但每一次失败，都留下一种方法。",
        body: "崩溃的流程。不稳定的模型。失败的原型。从第一块石头重建。",
      },
      scar: {
        title: "伤痕",
        line: "每一道伤痕，都成为留下来的形状。",
        body: "深耕。不断打磨。继续向前。",
      },
      canopy: {
        title: "树冠",
        line: "一个源头。五个声音的世界。",
        body: "SoraSleep · Noir · Dream · Lyra · Warborn。",
      },
      water: {
        title: "深水",
        line: "水面之下，另有一个世界在流动。",
        body: "音乐、影像、Nubo & Nubi、角色设计——想象是第二条河流。",
      },
      shelter: {
        title: "庇护",
        line: "活得足够久，便会成为别人的荫凉。",
        body: "AI 视觉制作。系统。工具。创意方向。",
      },
      season: {
        title: "下一季",
        line: "我没有回到从前的自己。我用留下的一切，建成更强的人。",
        secondary: "这棵树还没有完成。它仍在成为。",
        body: "让 AI、视觉、音乐与工具从同一条根生长。",
      },
    },
  },
  vi: {
    sound: "Âm thanh",
    mute: "Tắt tiếng",
    scroll: "Cuộn để tiếp tục",
    close: "Đóng",
    archive: "Lưu trữ",
    archiveTitle: "Tác phẩm",
    contactTitle: "Bắt đầu cộng tác",
    contactBody: "Sản xuất hình ảnh, hệ thống, thế giới âm nhạc, hoặc chỉ đạo sáng tạo — gửi một brief ngắn.",
    collaborate: "Bắt đầu cộng tác",
    explore: "Xem tác phẩm",
    chapters: {
      seed: {
        title: "Hạt",
        line: "Mọi hình lớn đều bắt đầu từ chỗ không ai thấy.",
        body: "Trần Quyết Thắng — SoraSleep. Creative technologist, nghệ sĩ thị giác AI, producer, người làm một mình.",
      },
      roots: {
        title: "Rễ đầu",
        line: "Tôi học bằng cách dựng, phá, rồi dựng lại.",
        body: "Nền móng tự học: phần việc không nhìn thấy dưới mỗi tấm ảnh.",
        items: ["Generative AI", "Stable Diffusion", "ComfyUI", "LoRA Training", "Fine-tuning"],
      },
      trunk: {
        title: "Thân cây",
        line: "Nhiều năm thử nghiệm thành một cách làm việc.",
        body: "Sản xuất AI freelance, hình thương mại, nhân vật nhất quán, thế giới MV.",
        stats: [
          { k: "10M+", v: "lượt AI" },
          { k: "500+", v: "dự án" },
          { k: "200+", v: "model & LoRA" },
          { k: "100+", v: "TVCs AI" },
        ],
      },
      storm: {
        title: "Bão",
        line: "Có những mùa lấy đi nhiều hơn những gì chúng cho.",
        secondary: "Nhưng mỗi lần thất bại đều để lại một phương pháp.",
        body: "Workflow gãy. Model bất ổn. Prototype hỏng. Dựng lại từ viên đá đầu.",
      },
      scar: {
        title: "Sẹo",
        line: "Mỗi vết sẹo trở thành một phần của hình còn lại.",
        body: "Làm sâu. Mài mãi. Tiếp tục đi.",
      },
      canopy: {
        title: "Tán",
        line: "Một nguồn. Năm thế giới âm thanh.",
        body: "SoraSleep · Noir · Dream · Lyra · Warborn.",
      },
      water: {
        title: "Nước sâu",
        line: "Dưới mặt nước, một thế giới khác đang chuyển.",
        body: "Nhạc, ảnh điện ảnh, Nubo & Nubi, thiết kế nhân vật — trí tưởng như dòng thứ hai.",
      },
      shelter: {
        title: "Chỗ trú",
        line: "Cái sống đủ lâu rồi sẽ thành chỗ trú.",
        body: "Sản xuất AI. Hệ thống. Công cụ. Chỉ đạo sáng tạo.",
      },
      season: {
        title: "Mùa tiếp",
        line: "Tôi không trở lại người cũ. Tôi dựng người mạnh hơn từ những gì còn lại.",
        secondary: "Cây chưa xong. Nó vẫn đang thành.",
        body: "Một thực hành nơi AI, nghệ thuật thị giác, nhạc và công cụ mọc từ cùng một rễ.",
      },
    },
  },
};

export function detectLocale(): Locale {
  if (typeof navigator === "undefined") return "en";
  try {
    const saved = localStorage.getItem("sora-locale");
    if (saved === "en" || saved === "zh" || saved === "vi") return saved;
  } catch {
    /* ignore */
  }
  const lang = navigator.language.toLowerCase();
  if (lang.startsWith("vi")) return "vi";
  if (lang.startsWith("zh")) return "zh";
  return "en";
}
