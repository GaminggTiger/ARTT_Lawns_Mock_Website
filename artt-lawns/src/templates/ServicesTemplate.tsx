import Image from "next/image";
import Link from "next/link";

// Add confirmed service inclusions, service areas and pricing here as available.
const services = [
  {
    id: "lawns",
    number: "01 /",
    title: "Lawn maintenance",
    description: "A cared-for lawn makes your outdoor space feel more inviting. Talk to ARTT about the maintenance your lawn needs.",
    details: ["The approximate size of your lawn", "Its current condition and any access restrictions", "Whether you are enquiring about a one-off job or ongoing care"],
  },
  {
    id: "gardens",
    number: "02 /",
    title: "Garden maintenance",
    description: "Give your garden beds and surrounding greenery some attention. Share the areas you would like maintained and the result you have in mind.",
    details: ["Which garden areas need attention", "What you would like tidied or maintained", "Any priorities or timing you would like to discuss"],
  },
];

export default function ServicesTemplate() {
  return (
    <div className="garden-home services-page">
      <section className="garden-hero" aria-labelledby="services-page-title">
        <div className="garden-hero-copy">
          <p className="garden-eyebrow">Our services</p>
          <h1 id="services-page-title">Care for your<br /><em>outdoors.</em></h1>
          <p className="garden-intro">
            ARTT Lawns and Garden Maintenance cares for lawns, gardens and
            outdoor spaces. Tell us what needs attention, and the team can
            discuss the work with you.
          </p>
          <div className="garden-actions">
            <Link className="garden-button" href="/#get-a-quote">Get a Quote <span aria-hidden="true">&rarr;</span></Link>
            <a className="garden-text-link" href="#maintenance-services">Explore our services <span aria-hidden="true">&darr;</span></a>
          </div>
        </div>
        <figure className="garden-hero-photo">
          <Image src="/images/Job1.jpg" alt="Garden beds beside a timber deck from the ARTT project gallery" fill priority sizes="(max-width: 767px) 100vw, 55vw" />
          <figcaption><span>Lawns &amp; Garden Maintenance</span><strong>A little attention goes a long way.</strong></figcaption>
        </figure>
      </section>

      <section id="maintenance-services" className="services-overview" aria-labelledby="maintenance-title">
        <div className="garden-section-heading">
          <div><p className="garden-eyebrow">What we do</p><h2 id="maintenance-title">Start with what<br />your garden needs.</h2></div>
          <p>Every outdoor space is different. The details below can help you describe your job when requesting a prospective quote.</p>
        </div>
        <div className="services-detail-list">
          {services.map(service => (
            <article className="services-detail" id={service.id} key={service.id}>
              <div>
                <span className="garden-service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <div className="services-checklist">
                <h4>Helpful details to include</h4>
                <ul>{service.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <aside className="services-unsure">
          <h3>Not sure which service to choose?</h3>
          <p>Select <strong>Other / not sure</strong> on the quote form and describe your outdoor space. The team can discuss whether the work is suitable.</p>
        </aside>
      </section>

      <section className="garden-services" aria-labelledby="services-process-title">
        <div className="garden-section-heading">
          <div><p className="garden-eyebrow">Your next step</p><h2 id="services-process-title">From enquiry<br />to a conversation.</h2></div>
          <Link className="garden-text-link" href="/#our-work">See our before-and-after gallery &rarr;</Link>
        </div>
        <ol className="services-steps">
          <li><span className="garden-service-number">01 /</span><h3>Describe the job</h3><p>Use the quote form to share your contact details, suburb and the work you have in mind.</p></li>
          <li><span className="garden-service-number">02 /</span><h3>Discuss the details</h3><p>The team can review your enquiry and contact you to clarify the job, location and requirements.</p></li>
          <li><span className="garden-service-number">03 /</span><h3>Consider your quote</h3><p>Discuss the proposed work and price before agreeing to proceed. A request does not confirm a booking.</p></li>
        </ol>
      </section>

      <section className="garden-contact" aria-labelledby="services-quote-title">
        <div><p className="garden-eyebrow">Tell us what you have in mind</p><h2 id="services-quote-title">A fresh start<br />for your garden.</h2><p>Share your suburb, job description and contact details to request a prospective quote. Service suitability, availability and pricing are confirmed directly with the team.</p></div>
        <Link className="garden-button garden-button-light" href="/#get-a-quote">Request a quote <span aria-hidden="true">&rarr;</span></Link>
      </section>
    </div>
  );
}
