import React from "react";
import { useTranslation } from "react-i18next";
import dandelionPurple from "assets/dandelion-purple-2.svg";
import env from "../../utils/env";
import { CONTACT_US_LINK } from "../../constants/contributeConstants";
import "./ContributeSection.css";

const SOP_LINK = `${env.LOCAL_PROXY()}/static/assets/support/support-ticket-process-sg-commons.pdf`;

const FLOWER_POSITIONS = ["top-left", "top-right", "bottom-left", "bottom-right"];

export default function ContributeSection() {
  const { t } = useTranslation();

  return (
    <section className="sg-contribute">
      {FLOWER_POSITIONS.map((position) => (
        <img
          key={position}
          src={dandelionPurple}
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
