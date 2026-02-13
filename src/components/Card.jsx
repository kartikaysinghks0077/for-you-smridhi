export default function Card({ children }) {
  return (
    <div className="w-[390px] h-[720px] relative rounded-3xl overflow-hidden shadow-2xl">

      {/* Background Image */}
      <img
        src="/bg.jpeg"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Pink overlay */}
      <div className="absolute inset-0 bg-pink-200/40 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-6">
        {children}
      </div>

    </div>
  );
}
