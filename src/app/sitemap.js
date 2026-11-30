export default function sitemap() {
  const base = "https://globale-nine.vercel.app";
  const paths = [
    "",
    "/toponimo",
    "/fonema",
    "/contenda",
    "/labaro",
    "/secessao",
    "/confim",
    "/sobre",
    "/creditos",
    "/como-jogar",
  ];

  return paths.map((path) => ({
    url: `${base}${path}`,
  }));
}
