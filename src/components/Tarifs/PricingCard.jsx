
import { Link } from "react-router-dom";

import "./PricingCard.scss";

function PricingCard({ offer }) {
  return (
    <article
      className={`pricing-card ${
        offer.highlighted
          ? "pricing-card--highlighted"
          : ""
      }`}
    >
      {offer.highlighted && (
        <span className="pricing-card__badge">
          Le plus populaire
        </span>
      )}

      <h2 className="pricing-card__title">
        {offer.name}
      </h2>

      <p className="pricing-card__description">
        {offer.description}
      </p>

      <div className="pricing-card__price">
        <span className="pricing-card__amount">
          {offer.price}
        </span>
        {offer.period && (
          <span className="pricing-card__period">
            {offer.period}
          </span>
        )}
      </div>

      <Link
        to={offer.link}
        className="pricing-card__button"
      >
        {offer.button}
      </Link>

      <div className="pricing-card__features">
        <p className="pricing-card__features-title">
          Ce qui est inclus
        </p>

        <ul className="pricing-card__features-list">
          {offer.features.map((feature) => (
            <li key={feature}>
              <span className="pricing-card__check">
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default PricingCard;
