import React from "react";

export default function UI() {
  const cards = [
    {
      title: "Ikoyi",
      subtitle: "+10% YoY Appreciation",
      price: "₦55M / sqft",
      image: "/ikoyi.png",
    },
    {
      title: "Victoria Island",
      subtitle: "Affordable & Growing",
      price: "₦24M / sqft",
      image: "/victoria.png",
    },
    {
      title: "Lekki",
      subtitle: "Luxury Demand Rising",
      price: "₦85M / sqft",
      image: "/lekki.png",
    },
    {
      title: "Ajah",
      subtitle: "Popular among young buyers",
      price: "₦31M / sqft",
      image: "/ajah.png",
    },
  ];

  return (
    <div
      className="min-h-screen p-8 bg-white relative"
      style={{
        backgroundImage:
          "url('/6bdd9eeb62b37f8a495ce0cf94b4deb454c62866.png')",
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'top-left',
        backgroundSize: 'contain',
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Section */}
        <div className="lg:col-span-1 space-y-6">
          <h1 className="text-4xl font-bold leading-tight">
            Discover <span className="text-green-600">Lagos</span><br />
            Neighborhood <span className="text-green-600">Trends</span><br />
            and <span className="text-green-600">Insights</span>
          </h1>
          <p className="text-gray-600">
            Discover trending areas and property values to make smarter investment decisions.
          </p>
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700 transition">
            View All →
          </button>

          <div className="bg-white rounded-xl shadow p-5">
            <h3 className="font-semibold mb-3">👍 What’s great here!</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Popular hub with modern 2BHK and 3BHK apartments</li>
              <li>• Close to business centers like Victoria Island and Ikoyi</li>
              <li>• Shopping malls, schools, and hospitals nearby</li>
              <li>• Strong demand from investors</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow p-5">
            <h3 className="font-semibold mb-3">⚠️ What needs attention!</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Traffic congestion during rush hours</li>
              <li>• Higher property prices</li>
              <li>• Limited land supply</li>
            </ul>
          </div>
        </div>

        {/* Right Section */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={card.image}
                alt={card.title}
                className="h-40 w-full  object-cover"
              />
              <div className="p-4 space-y-1">
                <h3 className="font-semibold text-lg">{card.title}</h3>
                <p className="text-green-600 text-sm">{card.subtitle}</p>
                <p className="text-gray-500 text-sm">Avg price: {card.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}