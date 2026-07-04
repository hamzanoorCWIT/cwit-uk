"use client";

import { FormEvent, useState } from "react";
import {
  DEFAULT_CONTACT_SUBMIT_BUTTON_TEXT,
  DEFAULT_CONTACT_SUCCESS_MESSAGE,
} from "@/app/lib/contact-form-config";
import styles from "./work-details-2.module.css";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  message: "",
};

type WorkDetails2ContactFormProps = {
  headingSub?: string;
  headingMain?: string;
};

export default function WorkDetails2ContactForm({
  headingSub = "Efficient, Scalable, Reliable",
  headingMain = "Let's talk!",
}: WorkDetails2ContactFormProps) {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: "success",
          message: DEFAULT_CONTACT_SUCCESS_MESSAGE,
        });
        setFormData(initialForm);
      } else {
        setSubmitStatus({
          type: "error",
          message: data?.error || "Something went wrong. Please try again.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={styles.contact} aria-labelledby="work-details-contact-heading">
      <div className={styles.contactInner}>
        <div className={styles.contactHeading} id="work-details-contact-heading">
          <span>{headingSub}</span>
          <strong>{headingMain}</strong>
        </div>

        <form className={styles.contactForm} onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Full name *"
              required
              disabled={isSubmitting}
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email *"
              required
              disabled={isSubmitting}
            />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              disabled={isSubmitting}
            />
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company"
              disabled={isSubmitting}
            />
          </div>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your project *"
            required
            disabled={isSubmitting}
          />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : DEFAULT_CONTACT_SUBMIT_BUTTON_TEXT}
          </button>
          {submitStatus.message ? (
            <p
              className={
                submitStatus.type === "success"
                  ? styles.formSuccess
                  : styles.formError
              }
            >
              {submitStatus.message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
