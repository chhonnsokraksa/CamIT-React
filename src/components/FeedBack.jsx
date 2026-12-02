import FeedBackCard from "./FeedBackCard";
import { feedback } from "../data/feedback";

export default function FeedBack() {
  return (
    <section id="feedback">
      <div className="container ">
        <div className="text-center">
          <h2 className="section-title">
            Loved by <span className="text-gradient">Thousands</span> of
            Learners
          </h2>
          <p className="section-subtitle">
            Here's what our students say about their learning experience on
            CamIT Library.
          </p>
        </div>
        <div className="row g-4">
          {feedback.map((t) => (
            <FeedBackCard
              key={t.id}
              item={t}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
