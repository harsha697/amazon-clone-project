// src/pages/GiftCards.jsx
import birthdayImg from '../images/images1.jpg';
import anniversaryImg from '../images/images2.jpg';
import weddingImg from '../images/images3.jpg';
import thankyouImg from '../images/images4.jpg';

export default function GiftCards() {
  const cardData = [
    { title: "Birthday", image: birthdayImg },
    { title: "Anniversary", image: anniversaryImg },
    { title: "Thank You", image: thankyouImg },
    { title: "Wedding", image: weddingImg },
  ];

  return (
    <div style={{ backgroundColor: "#EAEDED", minHeight: "100vh", paddingBottom: "50px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
        <div style={{
          width: "100%",
          height: "250px",
          backgroundImage: "url('https://images.unsplash.com/photo-1519682577862-22b62b24e493?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "8px",
          marginBottom: "30px"
        }} />

        <h2 style={{ color: "#232f3e", marginBottom: "20px" }}>Gift Cards</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px"
        }}>
          {cardData.map((card, idx) => (
            <div key={idx} style={{
              backgroundColor: "#fff",
              borderRadius: "8px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}>
              <img
                src={card.image}
                alt={`${card.title} Gift`}
                style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px", marginBottom: "10px" }}
              />
              <h4>{card.title} Gift Card</h4>
              <button style={{
                marginTop: "10px",
                padding: "8px 16px",
                backgroundColor: "#f0c14b",
                border: "1px solid #a88734",
                borderRadius: "4px",
                cursor: "pointer"
              }}>
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}