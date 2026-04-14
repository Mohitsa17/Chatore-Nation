import { Star } from "lucide-react";

export default function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: "Rohan Sharma",
      role: "B.Tech Student",
      initials: "RS",
      stars: 5,
      quote: "Bilkul ghar jaisa khana! Dal tadka aur phulke are exactly like my mom makes. Best decision joining ChatoreNation.",
    },
    {
      id: 2,
      name: "Priya Verma",
      role: "Software Engineer",
      initials: "PV",
      stars: 5,
      quote: "As a working woman, this has been a lifesaver. Fresh, hot lunch delivered timely. No more canteen food!",
    },
    {
      id: 3,
      name: "Amit Patel",
      role: "MBA Student",
      initials: "AP",
      stars: 4.5,
      quote: "The Premium plan is totally worth it. Paneer on weekends is a bonus. Hygienic kitchen, very professional.",
    },
    {
      id: 4,
      name: "Sneha Gupta",
      role: "College Student",
      initials: "SG",
      stars: 5,
      quote: "Weekend Thali plan is perfect for me. Saturday Chole Bhature here is literally the best in the city.",
    },
    {
      id: 5,
      name: "Vikram Singh",
      role: "Working Professional",
      initials: "VS",
      stars: 5,
      quote: "Been here 2 years now. Never had a bad meal. Feels like eating at a relative's house. Highly recommend.",
    },
    {
      id: 6,
      name: "Kavya Nair",
      role: "PG Resident",
      initials: "KN",
      stars: 5,
      quote: "Monthly Feast plan is unbeatable. Sunday biryani and the sweet on festivals is just wonderful. Pure love.",
    },
  ];

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1 text-[#F97316]">
        {[1, 2, 3, 4, 5].map((star) => (
          <div key={star}>
            {star <= Math.floor(rating) ? (
              <Star className="w-4 h-4 fill-current" />
            ) : star === Math.ceil(rating) && !Number.isInteger(rating) ? (
              <div className="relative w-4 h-4">
                <Star className="w-4 h-4 text-[#F97316]" />
                <div className="absolute inset-0 overflow-hidden w-1/2">
                  <Star className="w-4 h-4 fill-current text-[#F97316]" />
                </div>
              </div>
            ) : (
              <Star className="w-4 h-4 text-gray-300" />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <section id="reviews" className="py-24 bg-[#14532D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-poppins text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight drop-shadow-md">
            What Our Members Say
          </h2>
          <p className="text-xl text-green-100 mt-4 leading-relaxed font-medium">
            500+ happy stomachs can&apos;t be wrong 😄
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full"
            >
              <div className="flex items-center gap-4 mb-4">
                {/* Avatar Initials */}
                <div className="w-12 h-12 rounded-full bg-green-100 text-[#14532D] flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {review.initials}
                </div>
                <div>
                  <h4 className="font-poppins font-bold text-zinc-900 text-lg leading-tight">
                    {review.name}
                  </h4>
                  <p className="text-zinc-500 text-sm">{review.role}</p>
                </div>
              </div>
              
              <div className="mb-4">
                {renderStars(review.stars)}
              </div>
              
              <div className="flex-1">
                <p className="italic text-zinc-700 leading-relaxed">
                  &quot;{review.quote}&quot;
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Rating */}
        <div className="mt-16 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <span className="text-[#FBBF24] text-3xl">★</span>
            <span className="font-poppins text-white font-bold text-2xl tracking-wide">
              4.8 / 5.0
            </span>
            <span className="text-green-100 border-l border-green-700/50 pl-3 ml-1 text-sm md:text-base">
              based on 500+ reviews
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
