import logo from "../../public/eno logo.jpg";

const Hero = ({
  name = "Ebrahem M. Kenawy",
  title = "Mobile Tech & Accessories Expert",
}) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-[#1a1200] to-black px-4 py-20">
      {" "}
      {/* Background decorative blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto gap-8">
        {/* Avatar */}
        <div className="relative">
          <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden ring-4 ring-blue-400/40 ring-offset-4 ring-offset-slate-900 shadow-2xl">
            <img
              src={logo}
              alt={"avatarUrl"}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Online indicator */}
          <span className="absolute bottom-2 right-2 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-900 shadow" />
        </div>

        {/* Text */}
        <div className="space-y-3">
          <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase">
            Welcome
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            {name}
          </h1>
          <p className="text-blue-300 text-lg md:text-xl font-medium">
            {title}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
//  <div className="w-full h-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
//                 <span className="text-white text-4xl md:text-5xl font-bold select-none">
//                   {name
//                     .split(" ")
//                     .map((n) => n[0])
//                     .join("")
//                     .slice(0, 2)}
//                 </span>
//               </div>
