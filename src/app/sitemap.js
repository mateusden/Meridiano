export default function sitemap() {
  const base = "https://globale-nine.vercel.app";
  const paths = ["", "/toponimo", "/fonema", "/contenda", "/labaro", "/sobre", "/secessao", "/confim", "/como-jogar"];

  return paths.map((p) => ({
    url: base + p,
    lastModified: new Date(),
  }));
}