import React from "react";
import { useLanguage } from "../../context/LanguageContext";

const CTA = () => {
  const { t } = useLanguage();
  return (
    <div className="cta">
      <a
        href=""
        download
        className="btn"
      >
        {t.header.cta_cv}
      </a>
      <a href="#contact" className="btn btn-primary">
        {t.header.cta_talk}
      </a>
    </div>
  );
};

export default CTA;
