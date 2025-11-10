import { useState, useEffect } from 'react';
interface Review {
  name: string;
  testimonial: string;
  profileImage?: string;
  companyLogo?: string;
  position: string;
  company: string;
}
const OurValuesSection = () => {
const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    fetch('/data/reviews.json')
      .then(response => response.json())
      .then(data => setReviews(data))
      .catch(error => console.error('Error loading reviews:', error));
  }, []);

  const midPoint = Math.ceil(reviews.length / 2);
  const firstRow = reviews.slice(0, midPoint);
  const secondRow = reviews.slice(midPoint);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
            <div className="lg:w-1/2">
              <div className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-4">
                Our Values
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Driven by Standards, Defined by Dedication
              </h2>
            </div>

            <div className="lg:w-1/2">
              <p className="text-gray-300 text-lg mb-6">
                Our mission is to empower businesses with Xyroo's web and ERP solutions,
                designed to streamline operations, improve productivity, and deliver real-time insights.
              </p>
              <button className="relative px-6 py-3 border-2 border-cyan-500 rounded-lg overflow-hidden group hover:border-cyan-400 transition-colors">
                <span className="relative z-10 text-cyan-400 font-semibold group-hover:text-gray-900 transition-colors">
                  Get started
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="mb-8">
            <div className="flex gap-6 animate-scroll-left">
              {[...firstRow, ...firstRow].map((review, index) => (
                <ValueCard key={`row1-${index}`} review={review} />
              ))}
            </div>
          </div>

          <div>
            <div className="flex gap-6 animate-scroll-right">
              {[...secondRow, ...secondRow].map((review, index) => (
                <ValueCard key={`row2-${index}`} review={review} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll-left {
          animation: scroll-left 20s linear infinite;
        }

        .animate-scroll-right {
          animation: scroll-right 20s linear infinite;
        }

        .animate-scroll-left:hover,
        .animate-scroll-right:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

const ValueCard = ({ review }: { review: Review }) => {
  return (
    <div className="flex-shrink-0 w-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-xl border border-slate-700 p-8 hover:shadow-2xl hover:border-cyan-500/50 transition-all">
      <div className="mb-6">
        <h4 className="text-2xl font-bold text-white">
          {review.name}
        </h4>
      </div>

      <div className="mb-8">
        <p className="text-gray-300 leading-relaxed">
          {review.testimonial}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
          {review.profileImage ? (
            <img
              src={review.profileImage}
              alt={review.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-white font-bold text-xl">
              {review.companyLogo}
            </span>
          )}
        </div>
        <div>
          <div className="font-semibold text-white">{review.position}</div>
          <div className="text-sm text-gray-400">{review.company}</div>
        </div>
      </div>
    </div>
  );
};

export default OurValuesSection;
