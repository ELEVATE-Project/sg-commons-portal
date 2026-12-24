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
    <section className="contribute_section">
      {FLOWER_POSITIONS.map((position) => (
        <img
          key={position}
          src={dandelionPurple}
          alt=""
          aria-hidden="true"
          className={[
            "contribute_dandelion",
            `contribute_dandelion_${position.replace("-", "_")}`,
            position.startsWith("bottom") ? "contribute_dandelion_lower" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        />
      ))}

      <div className="contribute_inner">
        <h2 className="contribute_title">
          {t("repository.contribute.title")}
        </h2>
        <p className="contribute_description">
          {t("repository.contribute.descriptionLine1")}
          <br className="contribute_break" />{" "}
          {t("repository.contribute.descriptionLine2")}
        </p>
        <a href={CONTACT_US_LINK} className="contribute_cta">
          {t("repository.contribute.ctaButton")}
        </a>
        <a
          href={SOP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="contribute_link"
        >
          {t("repository.contribute.sopLink")}
        </a>
      </div>
    </section>
  );
}
