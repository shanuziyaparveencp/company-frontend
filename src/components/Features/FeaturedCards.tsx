interface Card {
  icon: string;
  title: string;
  description: string;
}

interface FeaturedCardsProps {
  cards: Card[];
}
export default function FeaturedCards({ cards }: FeaturedCardsProps) {
  return (
    <section className="py-20"> {/* same background + text color */}
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10">
          {cards.map((card, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-gradient-to-b from-[#0f172a] to-[#020617] shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <img
                  src={card.icon}
                  loading="lazy"
                  alt="info icon"
                  className="w-12 h-12"
                />
                <h3 className="text-xl font-semibold text-[#8b5cf6]">
                  {card.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
