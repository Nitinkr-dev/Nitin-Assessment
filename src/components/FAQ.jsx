import { faqData } from '../data/faqData';
import './FAQ.css';

function FAQ() {
  return (
    <section id="faq" className="faq">
      <div className="container">
        <div className="section-title">
          <span className="eyebrow">Questions</span>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="accordion" id="faqAccordion">
          {faqData.map((faq, index) => (
            <div className="accordion-item" key={faq.id}>
              <h2 className="accordion-header" id={`faq-heading-${faq.id}`}>
                <button
                  className={`accordion-button ${index !== 0 ? 'collapsed' : ''}`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#faq-collapse-${faq.id}`}
                  aria-expanded={index === 0}
                  aria-controls={`faq-collapse-${faq.id}`}
                >
                  {faq.question}
                </button>
              </h2>
              <div
                id={`faq-collapse-${faq.id}`}
                className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                aria-labelledby={`faq-heading-${faq.id}`}
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
