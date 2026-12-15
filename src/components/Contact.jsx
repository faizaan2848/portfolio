import { whatsappHref } from "../config/site.js";
import Button from "./Button.jsx";
import ContactForm from "./ContactForm.jsx";
import Reveal from "./Reveal.jsx";
import Splat, { Paint } from "./Splat.jsx";

export default function Contact() {
  // Until an email / WhatsApp number is added in the config, these buttons
  // scroll to the enquiry form instead of going nowhere.
  //const email = emailHref("Project enquiry");
  const whatsapp = whatsappHref();

  return (
    <section id="contact" className="contact has-grid" aria-labelledby="contact-title">
      <Splat seed={23} drops={9} className="contact__splat" />

      <div className="container">
        <Reveal>
          <p className="eyebrow">[04] Contact</p>
          <h2 id="contact-title" className="display display--contact">
            Have an idea? Let's <Paint seed={14}>build</Paint> it.
          </h2>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__intro" delay={80}>
            <p className="lede lede--dark">
              Looking for a website or a digital solution for your business? I'd be happy to discuss
              your project.
            </p>

            <div className="btn-row">
              
              <Button
                href={whatsapp || "#enquiry"}
                variant="outline-light"
                external={Boolean(whatsapp)}
                {...(whatsapp ? {} : { "data-unset": "true" })}
              >
                WhatsApp
              </Button>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
