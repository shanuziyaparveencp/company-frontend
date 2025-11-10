interface RevolutionaryItem {
  icon: string;
  title: string;
  description: string;
}

interface RevolutionaryProps {
  items: RevolutionaryItem[];
}

export default function Revolutionary({ items }: RevolutionaryProps) {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-16">
          <div className="max-w-xl mb-8 md:mb-0">
            <div className="text-[#8b5cf6] text-sm uppercase tracking-wider font-semibold mb-2">
              XYROO Services
            </div>
            <h2 className="text-4xl font-bold text-white leading-snug">
              Building intelligent digital products and business solutions
            </h2>
          </div>

          <div className="max-w-lg">
            <p className="text-gray-400 mb-4">
              From web and mobile apps to enterprise ERP systems — XYROO delivers tailored software
              that powers efficiency, growth, and innovation for your business.
            </p>
            <a
              href="#"
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-[#8b5cf6] text-[#8b5cf6] hover:bg-[#8b5cf6] hover:text-white transition-all duration-300"
            >
              Explore Expertise
            </a>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {items.map((item, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-gradient-to-b from-[#0f172a] to-[#020617] border border-gray-800 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <img
                  src={item.icon}
                  loading="lazy"
                  alt={item.title}
                  className="w-12 h-12"
                />
                <h3 className="text-xl font-semibold text-[#8b5cf6]">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
