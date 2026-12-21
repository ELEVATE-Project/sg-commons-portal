import React from "react";
import { useTranslation } from "react-i18next";
import dandelionPurple1 from "assets/dandelion-purple-1.svg";
import dandelionPurple2 from "assets/dandelion-purple-2.svg";
import env from "../../utils/env";
import { CONTACT_US_LINK } from "../../constants/contributeConstants";
import "./ContributeSection.css";

const SOP_LINK = `${env.LOCAL_PROXY()}/static/assets/support/support-ticket-process-sg-commons.pdf`;

const FLOWERS = [
  { src: dandelionPurple2, position: "top-left" },
  { src: dandelionPurple2, position: "top-right" },
  { src: dandelionPurple1, position: "bottom-left" },
  { src: dandelionPurple1, position: "bottom-right" },
];

export default function ContributeSection() {
  const { t } = useTranslation();

  return (
    <section className="sg-contribute">
      {FLOWERS.map(({ src, position }) => (
        <img
          key={position}
          src={src}
          alt=""
          aria-hidden="true"
          className={`sg-contribute__flower sg-contribute__flower--${position}`}
        />
      ))}

      <div className="sg-contribute__inner">
        <h2 className="sg-contribute__title">
          {t("repository.contribute.title")}
        </h2>
        <p className="sg-contribute__desc">
          {t("repository.contribute.descriptionLine1")}
          <br className="sg-contribute__break" />{" "}
          {t("repository.contribute.descriptionLine2")}
        </p>
        <a href={CONTACT_US_LINK} className="sg-contribute__cta">
          {t("repository.contribute.ctaButton")}
        </a>
        <a
          href={SOP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="sg-contribute__link"
        >
          {t("repository.contribute.sopLink")}
        </a>
      </div>
    </section>
  );
}
