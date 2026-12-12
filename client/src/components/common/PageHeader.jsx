import { useLocation } from "react-router-dom";

import bannerImages from "../../utils/bannerImages";
import "../../styles/PageHeader.css";

// Optional prop "image" lets one page override the photo from bannerImages.js
function PageHeader({ title, subtitle, image }) {
  // useLocation tells us the current URL path, like "/about"
  const { pathname } = useLocation();

  // Use the prop first, then this page's photo, then the default photo
  const bannerImage = image || bannerImages[pathname] || bannerImages.default;

  const style = bannerImage
    ? { backgroundImage: `url(${bannerImage})` }
    : undefined;

  return (
    <section
      className={bannerImage ? "page-header has-image" : "page-header"}
      style={style}
    >
      <div className="page-header-overlay"></div>

      <div className="container page-header-content">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}

export default PageHeader;