// IMPORTANT: Replace with your own domain address - it's used for SEO in meta tags and schema
const baseURL = "https://portfolio-phamvannhattruong.vercel.app";

// metadata for pages
const meta = {
  home: {
    path: "/",
    title: "Phạm Văn Nhật Trường — Portfolio",
    description:
      "Portfolio cá nhân của Phạm Văn Nhật Trường — Full-Stack Web Developer chuyên xây dựng ứng dụng web hiện đại với Next.js & TypeScript.",
    image: "/images/og/home.jpg",
    canonical: baseURL,
    robots: "index,follow",
    alternates: [{ href: baseURL, hrefLang: "vi" }],
  },
};

// default schema data
const schema = {
  logo: "",
  type: "Person",
  name: "Phạm Văn Nhật Trường",
  description: meta.home.description,
  email: "truongphamnhat2004@gmail.com",
};

export { meta, schema, baseURL };
