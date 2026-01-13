import "./Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>

      <div className="testimonial-cards">
        <div className="testimonial-card">
          <p>
            “The chicken biryani was absolutely delicious and full of flavor.
            Highly recommended!”
          </p>
          <h4>⭐ ⭐ ⭐ ⭐ ⭐</h4>
          <span>- Harshitha</span>
        </div>

        <div className="testimonial-card">
          <p>
            “Best food delivery experience. Hot food and quick delivery.
            Loved it!”
          </p>
          <h4>⭐ ⭐ ⭐ ⭐ ⭐</h4>
          <span>- Sneha</span>
        </div>

        <div className="testimonial-card">
          <p>
            “Paneer biryani was amazing. Great taste and quality.”
          </p>
          <h4>⭐ ⭐ ⭐ ⭐</h4>
          <span>- Sanjana</span>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
