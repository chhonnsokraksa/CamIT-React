import { Link } from "react-router-dom";
import { plans } from "../data/Plans";
import "../styles/Plans.css";

export default function Plans() {
  function renderPrice(plan) {
    if (plan.price === 0) {
      return "Free";
    }
    return "$" + plan.price;
  }

  function renderFeature(feature) {
    return (
      <li
        key={feature}
        className="mb-2"
      >
        <i className="bi bi-check-circle-fill text-primary me-2"></i>
        {feature}
      </li>
    );
  }

  function renderPlan(plan) {
    let cardClass = "plan-card card h-100 text-center p-4";
    let buttonClass = "btn btn-outline-primary rounded-pill w-100";

    if (plan.featured) {
      cardClass = "plan-card card h-100 text-center p-4 border-primary shadow";
      buttonClass = "btn btn-primary rounded-pill w-100";
    }

    return (
      <div
        className="col-md-6 col-lg-4"
        key={plan.id}
      >
        <div className={cardClass}>
          {plan.featured && (
            <span className="badge bg-primary rounded-pill align-self-center mb-2">
              Most Popular
            </span>
          )}

          <h5 className="fw-bold">{plan.name}</h5>

          <div className="my-3">
            <span className="display-5 fw-bold">{renderPrice(plan)}</span>
            {plan.price > 0 && (
              <span className="text-muted"> / {plan.period}</span>
            )}
          </div>

          <ul className="list-unstyled text-start flex-grow-1 mb-4">
            {plan.features.map(renderFeature)}
          </ul>

          <Link
            to={{ pathname: "/", hash: "#contact" }}
            className={buttonClass}
          >
            Choose {plan.name}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section
      id="plans"
      className="py-5"
    >
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">
            Simple <span className="text-gradient">Pricing</span>
          </h2>
          <p className="section-subtitle">
            Start for free and upgrade when you are ready to learn more.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {plans.map(renderPlan)}
        </div>
      </div>
    </section>
  );
}
