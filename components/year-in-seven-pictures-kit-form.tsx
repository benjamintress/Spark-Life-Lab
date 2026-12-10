"use client";

import { useEffect, useRef } from "react";
import { WORKSHEET_KIT_FORM } from "@/lib/year-in-seven-pictures";

// Signup for "Your Year in Seven Pictures". Styled exactly like the homepage Midlife Clarity Check form: it carries
// the same .sll-midlife-kit-form class, so the fields, button, spacing, reserved height and mobile layout come from the
// same CSS. Like the homepage form it has two fields: an optional first name above the required email address.
//
// The field labels, the button text and the after-submit message are also set here, so the page reads as approved
// even if the Kit form's own settings drift. Set the same texts in Kit too (Kit shows them before this script runs).

function setInputLabel(input: HTMLInputElement | null, label: string) {
  if (!input) return;
  if (input.placeholder !== label) input.placeholder = label;
  if (input.getAttribute("aria-label") !== label) input.setAttribute("aria-label", label);
}

function normalizeKitForm(container: HTMLDivElement) {
  const { firstNameLabel, emailLabel, buttonLabel, successMessage } = WORKSHEET_KIT_FORM;

  setInputLabel(container.querySelector<HTMLInputElement>('input[name="fields[first_name]"]'), firstNameLabel);
  setInputLabel(container.querySelector<HTMLInputElement>('input[name="email_address"]'), emailLabel);

  const buttonText = container.querySelector<HTMLSpanElement>(".formkit-submit > span");
  if (buttonText && buttonText.textContent !== buttonLabel) buttonText.textContent = buttonLabel;

  const success = container.querySelector<HTMLElement>(".formkit-alert-success");
  if (success && success.textContent?.trim() && success.textContent !== successMessage) {
    success.textContent = successMessage;
  }
}

export function YearInSevenPicturesKitForm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { uid } = WORKSHEET_KIT_FORM;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !uid) return;

    container.innerHTML = "";

    const normalize = () => normalizeKitForm(container);
    const observer = new MutationObserver(normalize);
    const timers = [0, 500, 1500].map((delay) => window.setTimeout(normalize, delay));

    observer.observe(container, { childList: true, subtree: true, characterData: true });

    const script = document.createElement("script");
    script.async = true;
    script.dataset.uid = uid;
    script.src = `https://sparklifelab.kit.com/${uid}/index.js`;
    container.appendChild(script);

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
      container.innerHTML = "";
    };
  }, [uid]);

  if (!uid) {
    return <FormPreview />;
  }

  return (
    <div
      ref={containerRef}
      className="sll-midlife-kit-form sll-worksheet-kit-form"
      aria-label="Your Year in Seven Pictures signup form"
    />
  );
}

// Shown only while no Kit form UID is set. Same markup classes as a Kit embed, so it renders with the live styles.
function FormPreview() {
  const { firstNameLabel, emailLabel, buttonLabel } = WORKSHEET_KIT_FORM;
  return (
    <div className="sll-midlife-kit-form sll-worksheet-kit-form" data-preview="true">
      <form className="formkit-form" onSubmit={(event) => event.preventDefault()} aria-label="Form preview">
        <div className="formkit-fields">
          <div className="formkit-field">
            <input
              className="formkit-input"
              type="text"
              name="fields[first_name]"
              placeholder={firstNameLabel}
              aria-label={firstNameLabel}
              disabled
            />
          </div>
          <div className="formkit-field">
            <input
              className="formkit-input"
              type="email"
              name="email_address"
              placeholder={emailLabel}
              aria-label={emailLabel}
              required
              disabled
            />
          </div>
          <button className="formkit-submit" type="submit" disabled>
            <span>{buttonLabel}</span>
          </button>
        </div>
      </form>
      <p className="worksheet-form-preview-note">Preview only. The Kit form will be embedded here.</p>
    </div>
  );
}
