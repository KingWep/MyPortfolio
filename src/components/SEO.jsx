import { Helmet } from "react-helmet-async";

export default function SEO({ title, description, keywords, ogImage, url }) {
  const siteName = "LENG CHANTHA - Portfolio";
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const defaultDesc = "Personal portfolio of Leng Chantha, a passionate Frontend Developer specializing in React and modern web technologies.";
  const defaultKeywords = "Leng Chantha, Frontend Developer, React Developer, Web Developer, Portfolio, Cambodia";
  const defaultImage = "/images/profile.JPG";
  const defaultUrl = "https://lengchantha.com"; // Replace with actual domain

  return (
    <Helmet>
      {/* Standard Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      <meta name="keywords" content={keywords || defaultKeywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url || defaultUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDesc} />
      <meta property="og:image" content={ogImage || defaultImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url || defaultUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || defaultDesc} />
      <meta name="twitter:image" content={ogImage || defaultImage} />

      {/* JSON-LD Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Leng Chantha",
          url: defaultUrl,
          image: defaultUrl + defaultImage,
          sameAs: [
            "https://github.com/KingWep",
            "https://www.linkedin.com/in/leng-chantha-460b59385"
          ],
          jobTitle: "Frontend Developer",
        })}
      </script>
    </Helmet>
  );
}
