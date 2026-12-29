export const portfolio = {
  person: {
    name: "Phạm Văn Nhật Trường",
    shortName: "Nhật Trường",
    role: "Full-Stack Web Developer",
    tagline:
      "Xây dựng các ứng dụng web hiện đại, tối ưu hiệu năng và trải nghiệm người dùng tinh tế.",
    about:
      "Mình là lập trình viên đam mê xây dựng sản phẩm web từ giao diện đến hệ thống backend. Mình tập trung vào mã nguồn sạch, kiến trúc rõ ràng và trải nghiệm mượt mà trên mọi thiết bị.",
    location: "Việt Nam",
    availability: "Sẵn sàng cho cơ hội mới",
    email: "truongphamnhat2004@gmail.com",
    github: "https://github.com/phamvannhattruong",
    linkedin: "https://linkedin.com",
  },

  nav: [
    { label: "Giới thiệu", href: "#about" },
    { label: "Dự án", href: "#projects" },
    { label: "Kinh nghiệm", href: "#experience" },
    { label: "Liên hệ", href: "#contact" },
  ],

  skills: [
    {
      category: "Frontend",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Once UI", "HTML / CSS"],
    },
    {
      category: "Backend & Database",
      items: ["Node.js", "REST API", "PostgreSQL", "MongoDB", "Prisma"],
    },
    {
      category: "Công cụ & Triển khai",
      items: ["Git & GitHub", "Vercel", "Docker", "CI/CD", "Figma"],
    },
  ],

  projects: [
    {
      title: "Personal Portfolio",
      period: "2026",
      description:
        "Trang portfolio cá nhân xây dựng bằng Next.js và Once UI Design System, hỗ trợ Dark/Light mode, chuẩn SEO và triển khai tự động trên Vercel.",
      tags: ["Next.js", "TypeScript", "Once UI", "Vercel"],
      github: "https://github.com/phamvannhattruong/portfolio",
      demo: "#",
    },
    {
      title: "Task & Project Manager",
      period: "2025",
      description:
        "Ứng dụng quản lý công việc theo bảng Kanban với kéo thả mượt mà, lọc trạng thái theo thời gian thực và đồng bộ dữ liệu.",
      tags: ["React", "TypeScript", "Node.js", "PostgreSQL"],
      github: "https://github.com/phamvannhattruong",
      demo: "",
    },
    {
      title: "E-Commerce Storefront",
      period: "2025",
      description:
        "Giao diện cửa hàng trực tuyến tối ưu tốc độ tải trang, tích hợp giỏ hàng, tìm kiếm sản phẩm và quy trình thanh toán gọn gàng.",
      tags: ["Next.js", "Tailwind CSS", "REST API"],
      github: "https://github.com/phamvannhattruong",
      demo: "",
    },
  ],

  experience: [
    {
      role: "Full-Stack Developer",
      company: "Dự án cá nhân & Freelance",
      period: "2024 — Hiện tại",
      summary:
        "Thiết kế, phát triển và triển khai các ứng dụng web hiện đại với React, Next.js và Node.js, chú trọng hiệu năng và khả năng bảo trì.",
    },
    {
      role: "Sinh viên Công nghệ Thông tin",
      company: "Đại học",
      period: "2022 — 2026",
      summary:
        "Nền tảng vững chắc về cấu trúc dữ liệu, giải thuật, cơ sở dữ liệu và phát triển phần mềm web full-stack.",
    },
  ],
};
