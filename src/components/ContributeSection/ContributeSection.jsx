import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Mail, Copy, CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import dandelionPurple from "assets/dandelion-purple-2.svg";
import env from "../../utils/env";
import {
  CONTACT_EMAIL,
  CONTACT_US_LINK,
  GMAIL_COMPOSE_LINK,
} from "../../constants/contributeConstants";
import "./ContributeSection.css";

const SOP_LINK = `${env.LOCAL_PROXY()}/static/assets/support/support-ticket-process-sg-commons.pdf`;

const FLOWER_POSITIONS = ["top-left", "top-right", "bottom-left", "bottom-right"];

const DESKTOP_MIN_WIDTH = 768;

function handleContactClick(event) {
  if (window.innerWidth >= DESKTOP_MIN_WIDTH) {
    event.preventDefault();
    window.open(GMAIL_COMPOSE_LINK, "_blank", "noopener,noreferrer");
  }
}

export default function ContributeSection() {
  const { t } = useTranslation();
  const [showCopiedToast, setShowCopiedToast] = useState(false);
  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(copyTimeoutRef.current);
  }, []);

  async function handleCopyEmail() {
    if (!navigator.clipboard) return;

    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      return;
    }

    setShowCopiedToast(true);
    clearTimeout(copyTimeoutRef.current);
    copyTimeoutRef.current = setTimeout(() => setShowCopiedToast(false), 2000);
  }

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
        <a
          href={CONTACT_US_LINK}
          className="contribute_cta"
          onClick={handleContactClick}
        >
          {t("repository.contribute.ctaButton")}
        </a>

        <div className="contribute_divider">
          <span className="contribute_divider_line" />
          <span className="contribute_divider_text">
            {t("repository.contribute.orWriteToUs")}
          </span>
          <span className="contribute_divider_line" />
        </div>

        <div className="contribute_email_box">
          <Mail
            className="contribute_email_icon"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="contribute_email_text">{CONTACT_EMAIL}</span>
          <span
            className={[
              "contribute_email_copy_wrap",
              showCopiedToast ? "contribute_email_copy_wrap--toast-active" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <button
              type="button"
              className="contribute_email_copy"
              onClick={handleCopyEmail}
              aria-label={t("repository.contribute.copyEmail")}
            >
              <Copy strokeWidth={1.5} aria-hidden="true" />
            </button>
            <span className="contribute_email_tooltip" aria-hidden="true">
              {t("repository.contribute.copy")}
            </span>
          </span>
        </div>

        <a
          href={SOP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="contribute_link"
        >
          {t("repository.contribute.sopLink")}
        </a>
      </div>

      {showCopiedToast &&
        createPortal(
          <div className="contribute_toast" role="status">
            <CheckCircle2
              className="contribute_toast_icon"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {t("repository.contribute.emailCopied")}
          </div>,
          document.body
        )}
    </section>
  );
}
