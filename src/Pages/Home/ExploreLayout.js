import React, { useState } from "react";
import "./ExploreLayout.css";

// 🔽 Import all images properly
import Img1 from "./Blueprint/1D.png";
import Img2 from "./Blueprint/2D.png";
import Img3 from "./Blueprint/3D.png";
import Img4 from "./Blueprint/4D.png";
import Img5 from "./Blueprint/5D.png";
import Img6 from "./Blueprint/6D.png";
import Img7 from "./Blueprint/7D.png";
import Img8 from "./Blueprint/8D.png";
import Img9 from "./Blueprint/9D.png";
import Img10 from "./Blueprint/10D.png";
import Img11 from "./Blueprint/11D.png";
import Img12 from "./Blueprint/12D.png";
import Img13 from "./Blueprint/13D.png";
import Img14 from "./Blueprint/14D.png";
import Img15 from "./Blueprint/15D.png";
import Img16 from "./Blueprint/16D.png";
import Img17 from "./Blueprint/17D.png";
import Img18 from "./Blueprint/18D.png";
import Img19 from "./Blueprint/19D.png";
import Img20 from "./Blueprint/20D.png";

const layoutsData = [
  {
    id: 1,
    name: "Compact 1BHK",
    type: "1BHK",
    size: "600 sq.ft",
    budget: "₹10.2 Lakh – ₹11.4 Lakh",
    img: Img1,
  },
  {
    id: 2,
    name: "Modern 2BHK",
    type: "2BHK",
    size: "900 sq.ft",
    budget: "₹14.4 Lakh – ₹16.2 Lakh",
    img: Img2,
  },
  {
    id: 3,
    name: "Luxury 3BHK",
    type: "3BHK",
    size: "1200 sq.ft",
    budget: "₹19.2 Lakh – ₹21.6 Lakh",
    img: Img3,
  },
  {
    id: 4,
    name: "Elite 4BHK",
    type: "4BHK",
    size: "1600 sq.ft",
    budget: "₹25.6 Lakh – ₹28.8 Lakh",
    img: Img4,
  },
  {
    id: 5,
    name: "Studio Flat",
    type: "Studio",
    size: "450 sq.ft",
    budget: "₹7.65 Lakh – ₹9.00 Lakh",
    img: Img5,
  },
  {
    id: 6,
    name: "Minimal 1BHK",
    type: "1BHK",
    size: "550 sq.ft",
    budget: "₹8.8 Lakh – ₹9.9 Lakh",
    img: Img6,
  },
  {
    id: 7,
    name: "Family 2BHK",
    type: "2BHK",
    size: "950 sq.ft",
    budget: "₹14.25 Lakh – ₹16.15 Lakh",
    img: Img7,
  },
  {
    id: 8,
    name: "Premium 3BHK",
    type: "3BHK",
    size: "1300 sq.ft",
    budget: "₹20.8 Lakh – ₹24.7 Lakh",
    img: Img8,
  },
  {
    id: 9,
    name: "Ultra Luxury 4BHK",
    type: "4BHK",
    size: "1800 sq.ft",
    budget: "₹36.0 Lakh – ₹46.8 Lakh",
    img: Img9,
  },
  {
    id: 10,
    name: "Compact Studio",
    type: "Studio",
    size: "400 sq.ft",
    budget: "₹7.2 Lakh – ₹8.8 Lakh",
    img: Img10,
  },
  {
    id: 11,
    name: "Cozy 1BHK",
    type: "1BHK",
    size: "620 sq.ft",
    budget: "₹9.92 Lakh – ₹11.78 Lakh",
    img: Img11,
  },
  {
    id: 12,
    name: "Spacious 2BHK",
    type: "2BHK",
    size: "1000 sq.ft",
    budget: "₹16 Lakh – ₹18 Lakh",
    img: Img12,
  },
  {
    id: 13,
    name: "Classic 3BHK",
    type: "3BHK",
    size: "1250 sq.ft",
    budget: "₹20.0 Lakh – ₹23.75 Lakh",
    img: Img13,
  },
  {
    id: 14,
    name: "Royal 4BHK",
    type: "4BHK",
    size: "1700 sq.ft",
    budget: "₹36.0 Lakh – ₹46.8 Lakh",
    img: Img14,
  },
  {
    id: 15,
    name: "Smart Studio",
    type: "Studio",
    size: "480 sq.ft",
    budget: "₹7.2 Lakh – ₹8.64 Lakh",
    img: Img15,
  },
  {
    id: 16,
    name: "Affordable 1BHK",
    type: "1BHK",
    size: "580 sq.ft",
    budget: "₹9.3 Lakh – ₹10.4 Lakh",
    img: Img16,
  },
  {
    id: 17,
    name: "Modern 2BHK Deluxe",
    type: "2BHK",
    size: "1100 sq.ft",
    budget: "₹27.2 Lakh – ₹30.4 Lakh",
    img: Img17,
  },
  {
    id: 18,
    name: "Green Living 3BHK",
    type: "3BHK",
    size: "1400 sq.ft",
    budget: "₹32 Lakh से ₹39 Lakh",
    img: Img18,
  },
  {
    id: 19,
    name: "Penthouse 4BHK",
    type: "4BHK",
    size: "2000 sq.ft",
    budget: "₹60 Lakh से ₹90 Lakh",
    img: Img19,
  },
  {
    id: 20,
    name: "Luxury Villa",
    type: "Villa",
    size: "2500 sq.ft",
    budget: "₹80.0 Lakh – ₹1.5 Cr",
    img: Img20,
  },
];

const ExploreLayouts = () => {
  const [filter, setFilter] = useState("All");
  const [selectedLayout, setSelectedLayout] = useState(null);
  const [zoom, setZoom] = useState(1);

  const filteredLayouts = layoutsData.filter(
    (layout) => filter === "All" || layout.type === filter
  );

  const handleView = (layout) => {
    setSelectedLayout(layout);
    setZoom(1); // reset zoom when modal opens
  };

  const handleDownload = () => {
    if (!selectedLayout) return;

    const img = new Image();
    img.crossOrigin = "anonymous"; // CORS issue avoid karne ke liye
    img.src = selectedLayout.img;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = img.width;
      canvas.height = img.height;

      // Draw original image
      ctx.drawImage(img, 0, 0, img.width, img.height);

      // ✅ Add repeated watermark
      ctx.font = `${Math.floor(img.width / 25)}px Arial Black`;
      ctx.fillStyle = "rgba(0, 0, 0, 0.15)"; // light black, transparent
      ctx.textAlign = "center";

      for (let x = 100; x < canvas.width; x += 300) {
        for (let y = 100; y < canvas.height; y += 200) {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(-Math.PI / 6); // tilt thoda diagonal
          ctx.fillText("HOMINEX", 0, 0);
          ctx.restore();
        }
      }

      // Download new watermarked image
      const link = document.createElement("a");
      link.download = `${selectedLayout.name}_Hominex.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    };
  };

  return (
    <div className="explore-layouts">
      <h2 className="explore-title">🏡 Explore Pre-Made Layouts</h2>

      {/* Filter */}
      <div className="filter-section">
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Studio">Studio</option>
          <option value="1BHK">1BHK</option>
          <option value="2BHK">2BHK</option>
          <option value="3BHK">3BHK</option>
          <option value="4BHK">4BHK</option>
          <option value="Villa">Villa</option>
        </select>
      </div>

      {/* Layout Cards */}
      <div className="layouts-grid">
        {filteredLayouts.map((layout) => (
          <div key={layout.id} className="layout-card">
            <div className="img-wrapper">
              <img src={layout.img} alt={layout.name} />
              <span className="watermark">HOMINEX</span>
            </div>
            <div className="layout-info">
              <h3>{layout.name}</h3>
              <p>
                {layout.type} • {layout.size}
              </p>
              <p className="budget">💰 {layout.budget}</p>{" "}
              {/* New budget field */}
              <div className="btn-group">
                <button className="btn free" onClick={() => handleView(layout)}>
                  View Layout
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredLayouts.length === 0 && (
          <p className="no-results">No layouts found 😔</p>
        )}
      </div>

      {/* Modal */}
      {selectedLayout && (
        <div className="modal-overlay" onClick={() => setSelectedLayout(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedLayout.name}</h3>
            <p className="budget">💰 {selectedLayout.budget}</p>{" "}
            {/* New budget field */}
            <div className="modal-img-wrapper">
              <img
                src={selectedLayout.img}
                alt={selectedLayout.name}
                style={{ transform: `scale(${zoom})` }}
              />
            </div>
            <div className="modal-controls">
              <button onClick={() => setZoom(zoom + 0.2)}>➕ Zoom In</button>
              <button onClick={() => zoom > 0.4 && setZoom(zoom - 0.2)}>
                ➖ Zoom Out
              </button>
              <button onClick={handleDownload}>💾 Save</button>
              <button onClick={() => setSelectedLayout(null)}>❌ Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExploreLayouts;
