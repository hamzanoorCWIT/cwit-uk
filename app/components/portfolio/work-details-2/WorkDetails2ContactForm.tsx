"use client";

import ContactForm from "@/app/components/ui/ContactForm";
import type { ResolvedContactFormProps } from "@/app/lib/contact-form-config";
import styles from "./work-details-2.module.css";

type WorkDetails2ContactFormProps = {
  headingSub?: string;
  headingMain?: string;
  contactForm: ResolvedContactFormProps;
};

export default function WorkDetails2ContactForm({
  headingSub = "Efficient, Scalable, Reliable",
  headingMain = "Let's talk!",
  contactForm,
}: WorkDetails2ContactFormProps) {
  if (!contactForm.fields.length) return null;

  return (
    <section className={styles.contact} aria-labelledby="work-details-contact-heading">
      <div className={styles.contactInner}>
        <div className={styles.contactHeading} id="work-details-contact-heading">
          <span>{headingSub}</span>
          <strong>{headingMain}</strong>
        </div>

        <ContactForm
          theme="light"
          fields={contactForm.fields}
          submitButtonText={contactForm.submitButtonText}
          successMessage={contactForm.successMessage}
        />
      </div>
    </section>
  );
}
