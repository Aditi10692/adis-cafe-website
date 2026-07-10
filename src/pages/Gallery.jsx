import React, { useState } from "react";
import "../styles/gallery.css";

function Gallery() {
  const [selectedImage, setSelectedImage] =
    useState(null);

  const [likes, setLikes] = useState({});

  const [rating, setRating] = useState(0);

  const [review, setReview] = useState("");

  const [reviews, setReviews] = useState([
    {
      stars: 5,
      text: "The best coffee in town!",
    },
    {
      stars: 5,
      text: "Perfect place for study sessions.",
    },
    {
      stars: 5,
      text: "Amazing desserts and ambience.",
    },
  ]);

  const images = [
    {
      category: "Ambience",
      src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800",
    },
    {
      category: "Ambience",
      src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800",
    },
    {
      category: "Coffee",
      src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800",
    },
    {
      category: "Coffee",
      src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
    },
    {
      category: "Desserts",
      src: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800",
    },
    {
      category: "Desserts",
      src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
    },
    {
      category: "Customer Moments",
      src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800",
    },
    {
      category: "Customer Moments",
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    },
    {
      category: "Behind The Scenes",
      src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800",
    },
    {
      category: "Behind The Scenes",
      src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800",
    },
  ];

  const submitReview = () => {
    if (!review || rating === 0) {
      alert(
        "Please provide both rating and review."
      );
      return;
    }

    setReviews([
      ...reviews,
      {
        stars: rating,
        text: review,
      },
    ]);

    setReview("");
    setRating(0);

    alert("Review submitted successfully!");
  };

  return (
    <div className="gallery-page">

      <h1>Our Gallery</h1>

      <p>
        Experience the warmth,
        flavors, and moments
        of Adi's Cafe.
      </p>

      <div className="gallery-grid">

        {images.map((image, index) => (
          <div
            className="gallery-card"
            key={index}
          >
            <img
              src={image.src}
              alt={image.category}
              onClick={() =>
                setSelectedImage(image.src)
              }
            />

            <div className="gallery-info">

              <h3>{image.category}</h3>

              <button
                onClick={() =>
                  setLikes({
                    ...likes,
                    [index]:
                      !likes[index],
                  })
                }
              >
                {likes[index]
                  ? "❤️ Liked"
                  : "🤍 Like Photo"}
              </button>

            </div>
          </div>
        ))}

      </div>

      {selectedImage && (
        <div
          className="modal"
          onClick={() =>
            setSelectedImage(null)
          }
        >
          <img
            src={selectedImage}
            alt="Enlarged"
            className="modal-image"
          />
        </div>
      )}

      {/* Review Form */}

      <section className="add-review-section">

        <h2>
          Rate Your Experience
        </h2>

        <div className="star-rating">

          {[1, 2, 3, 4, 5].map(
            (star) => (
              <span
                key={star}
                onClick={() =>
                  setRating(star)
                }
                className={
                  star <= rating
                    ? "star active"
                    : "star"
                }
              >
                ⭐
              </span>
            )
          )}

        </div>

        <textarea
          placeholder="Share your experience at Adi's Cafe..."
          value={review}
          onChange={(e) =>
            setReview(
              e.target.value
            )
          }
        />

        <button
          className="submit-review-btn"
          onClick={submitReview}
        >
          Submit Review
        </button>

      </section>

      {/* Reviews */}

      <section className="reviews-section">

        <h2>
          What Our Customers Say
        </h2>

        <div className="reviews-container">

          {reviews.map(
            (item, index) => (
              <div
                className="review-card"
                key={index}
              >
                <h3>
                  {"⭐".repeat(
                    item.stars
                  )}
                </h3>

                <p>
                  "{item.text}"
                </p>
              </div>
            )
          )}

        </div>

      </section>

      {/* Contact Section */}

      <section className="contact-section">

        <h2>
          Visit Adi's Cafe
        </h2>

        <div className="contact-info">

          <p>
            📍 Shimla,
            Himachal Pradesh,
            India
          </p>

          <p>
            📞 +91 XXXXX XXXXX
          </p>

          <p>
            ✉️ contact@adiscafe.com
          </p>

          <div className="social-links">

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Gallery;