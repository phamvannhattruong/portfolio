// IMPORTANT: Replace with your own domain address - it's used for SEO in meta tags and schema
const baseURL = "https://portfolio-seven-umber-wpeazt345q.vercel.app";

// metadata for pages
const meta = {
  home: {
    path: "/",
    title: "Pham Van Nhat Truong — AI & Machine Learning Engineer",
    description:
      "AI & Machine Learning Engineer specializing in Computer Vision (object detection, tracking, 3D LiDAR), low-latency ONNX/TensorRT & quantized CPU LLM inference, and end-to-end MLOps.",
    image: "/images/og/home.jpg",
    canonical: baseURL,
    robots: "index,follow",
    alternates: [{ href: baseURL, hrefLang: "en" }],
  },
};

// default schema data
const schema = {
  logo: "",
  type: "Person",
  name: "Pham Van Nhat Truong",
  description: meta.home.description,
  email: "truongphamnhat2004@gmail.com",
};

export { meta, schema, baseURL };
