import './PrototypeCallout.scss';

interface PrototypeCalloutProps {
  eyebrow: string;
  heading: string;
  description: string;
  buttonText: string;
  href: string;
  supportingText: string;
}

const PrototypeCallout: React.FC<PrototypeCalloutProps> = ({
  eyebrow,
  heading,
  description,
  buttonText,
  href,
  supportingText,
}) => {
  return (
    <section
      className="prototype-callout"
      aria-labelledby="prototype-callout-heading"
    >
      <p className="prototype-callout__eyebrow editorial-section-heading">
        {eyebrow}
      </p>
      <h2
        id="prototype-callout-heading"
        className="prototype-callout__heading editorial-content-heading"
      >
        {heading}
      </h2>
      <p className="prototype-callout__description">{description}</p>
      <div className="prototype-callout__action">
        <a
          className="prototype-callout__button"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {buttonText}
          <span className="visually-hidden"> (opens in a new tab)</span>
          <span aria-hidden="true"> ↗</span>
        </a>
        <p className="prototype-callout__note editorial-metadata">
          {supportingText}
        </p>
      </div>
    </section>
  );
};

export default PrototypeCallout;
