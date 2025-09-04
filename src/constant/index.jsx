
import React, { useState } from 'react';
import Card from '../components/common/cards'; // Assuming Card.js is in the same directory

const cardData = [
  {
    imageSrc: '/project_13.webp',
    title: 'AGAINST THE WIND',
    category: 'Art / Illustration',
  },
  {
    imageSrc: '/project_14.webp',
    title: 'AUTUMN NATURE',
    category: 'Web Design',
  },
  {
    imageSrc: '/project_15.webp',
    title: 'RETRO PEOPLE',
    category: 'WordPress',
  },
  {
    imageSrc: '/project_10.webp',
    title: 'YOUNG WOMAN',
    category: 'Html / Css',
  },
  {
    imageSrc: '/project_2.webp',
    title: 'GORGEOUS WOMAN',
    category: 'Photography',
  },
  {
    imageSrc: '/project_1.webp',
    title: 'COFFE TIME',
    category: 'Branding',
  },
  {
    imageSrc: '/project_3.webp',
    title: 'FASHION WOMAN',
    category: 'Web Design',
  },
  {
    imageSrc: '/project_6.webp',
    title: 'SUNSET OVER THE SEA',
    category: 'Photography',
  },
];

function App() {
  const [activeCardIndex, setActiveCardIndex] = useState(2); // Set initial active card, e.g., "RETRO PEOPLE"

  return (
    <div className="w-full   py-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  gap-0"> {/* Gap-0 to remove spacing between cards */}
        {cardData.map((card, index) => (
          <Card
            key={index}
            imageSrc={card.imageSrc}
            title={card.title}
            category={card.category}
            isActive={index === activeCardIndex}
            onClick={() => setActiveCardIndex(index)} // Optional: Make cards clickable to change active state
          />
        ))}
      </div>
    </div>
  );
}

export default App;