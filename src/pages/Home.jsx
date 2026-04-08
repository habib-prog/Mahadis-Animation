import {
  IoArrowUpOutline,
  IoColorPaletteOutline,
  IoHeartOutline,
  IoImageOutline,
  IoImagesOutline,
  IoRadioButtonOffOutline,
  IoTrendingUpOutline,
  IoVideocamOutline,
} from "react-icons/io5";

const featureItems = [
  { title: "Complete Branding Design", icon: IoColorPaletteOutline },
  { title: "Professional Video Editing", icon: IoVideocamOutline },
  { title: "High Quality Motion Graphic", icon: IoImagesOutline },
];

const modernCards = [
  { title: "High Quality Motion Graphic", icon: "spark" },
  { title: "High Quality Motion Graphic", icon: "heart" },
  { title: "High Quality Motion Graphic", icon: "arrow" },
  { title: "High Quality Motion Graphic", icon: "ring" },
  { title: "High Quality Motion Graphic", icon: "image" },
];

const stripItems = [
  { label: "Branding", topColor: "text-white", bottomColor: "text-white" },
  {
    label: "Marketing Planning",
    topColor: "text-[#f39b34]",
    bottomColor: "text-[#13151a]",
  },
  {
    label: "Motion Graphics",
    topColor: "text-white",
    bottomColor: "text-[#13151a]",
  },
  {
    label: "Digital Marketing",
    topColor: "text-[#f39b34]",
    bottomColor: "text-[#13151a]",
  },
  { label: "Video Editing", topColor: "text-white", bottomColor: "text-white" },
];

function CardIcon({ type }) {
  const iconMap = {
    spark: IoTrendingUpOutline,
    heart: IoHeartOutline,
    arrow: IoArrowUpOutline,
    ring: IoRadioButtonOffOutline,
    image: IoImageOutline,
  };
  const IconComponent = iconMap[type] ?? IoTrendingUpOutline;

  return <IconComponent className="h-4.5 w-4.5 text-[#f39b34]" />;
}

function Home() {
  return (
    <>
      {/* HERO SECTION START */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_8%,rgba(247,133,28,0.32)_0%,rgba(28,29,35,0.95)_56%,#0f1014_100%)]" />
        <div className="relative mx-auto flex min-h-[calc(82vh+30px)] max-w-7xl flex-col items-center justify-center px-5 pb-14 pt-16 text-center md:px-10">
          <h2 className="max-w-4xl text-6xl font-black uppercase leading-[0.98] tracking-tight md:text-8xl">
            <span className="text-white">We Build </span>
            <span className="bg-gradient-to-r from-[#ef3b31] to-[#f79a35] bg-clip-text text-transparent">
              Brands
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#f8a33f] to-[#ef6a31] bg-clip-text text-transparent">
              That
            </span>
            <span className="text-white"> Stand Out</span>
          </h2>

          <button
            type="button"
            className="mt-14 cursor-pointer rounded-md bg-gradient-to-r from-[#f7a43c] to-[#dd2f2f] px-8 py-3.5 text-[22px] font-semibold text-white shadow-[0_8px_22px_rgba(222,74,41,0.3)]"
          >
            Book a Call
          </button>

          <div className="mt-24 grid w-full max-w-5xl gap-8 md:grid-cols-3">
            {featureItems.map((item) => (
              <article
                key={item.title}
                className="flex items-center justify-center gap-4 md:justify-start"
              >
                <div className="grid h-[60px] w-[60px] place-items-center rounded-full border border-[#6b6f78] bg-[#1a1c22]/80">
                  <item.icon className="h-7 w-7 text-[#ff612f]" />
                </div>
                <p className="max-w-[220px] text-left text-[26px] leading-tight font-semibold text-[#f3f3f5]">
                  {item.title}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* HERO SECTION END */}

      {/* MODERN BRAND SECTION START */}
      <section className="bg-[#efefef] px-4 pb-18 pt-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1.9fr] lg:gap-14">
            {/* LEFT CONTENT START */}
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#e98a2c]">
                Best-In-Class
              </p>
              <h3 className="mt-3 text-[52px] font-black uppercase leading-[0.95] tracking-tight text-black md:text-[74px]">
                Build Your
                <br />
                Modern{" "}
                <span className="bg-gradient-to-b from-[#ef5e31] to-[#f79e3c] bg-clip-text text-transparent">
                  Brand
                </span>
                <br />
                With FSAE And
                <br />
                <span className="bg-gradient-to-b from-[#ef5e31] to-[#f79e3c] bg-clip-text text-transparent">
                  Power
                </span>
              </h3>
            </div>
            {/* LEFT CONTENT END */}

            {/* RIGHT SERVICE GRID START */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 pt-2 sm:gap-x-10 sm:gap-y-10 lg:grid-cols-3">
              {modernCards.map((card, index) => (
                <article
                  key={`${card.title}-${index}`}
                  className="max-w-[205px]"
                >
                  <div className="grid h-7 w-7 place-items-center rounded-full border border-[#ddd] bg-white">
                    <CardIcon type={card.icon} />
                  </div>
                  <h4 className="mt-3 text-[18px] leading-tight font-semibold text-black">
                    {card.title}
                  </h4>
                  <p className="mt-1 text-[12px] text-[#b1b1b1]">
                    Carefully crafted layered template
                  </p>
                </article>
              ))}
            </div>
            {/* RIGHT SERVICE GRID END */}
          </div>
        </div>

        {/* CROSS STRIP START */}
        <div className="relative mx-auto mt-22 h-24 max-w-[1500px] overflow-hidden md:h-36 md:overflow-visible">
          <div className="absolute left-1/2 top-1/2 h-24 w-[1200px] -translate-x-1/2 -translate-y-1/2 scale-[0.5] sm:w-[1320px] sm:scale-[0.7] md:w-[1400px] md:scale-100">
            <div className="absolute top-[40%] z-10 w-[106%] -translate-y-1/2 -rotate-6 bg-[#191a1f] py-1.5 -left-[3%]">
              <div className="flex items-center justify-center gap-7 px-16 text-[30px] font-bold whitespace-nowrap">
                {stripItems.map((item, index) => (
                  <span
                    key={`dark-${item.label}`}
                    className={`inline-flex items-center gap-7 ${
                      index === 0 ? "pl-8" : ""
                    } ${index === stripItems.length - 1 ? "pr-8" : ""}`}
                  >
                    <span className={item.topColor}>{item.label}</span>
                    <span className="text-[#ef3f33]">+</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="absolute top-[40%] w-[106%] -translate-y-1/2 rotate-4 bg-[#f29a34] py-1.5 -left-[3%]">
              <div className="flex items-center justify-center gap-7 px-16 text-[30px] font-bold whitespace-nowrap">
                {stripItems.map((item, index) => (
                  <span
                    key={`orange-${item.label}`}
                    className={`inline-flex items-center gap-7 ${
                      index === 0 ? "pl-8" : ""
                    } ${index === stripItems.length - 1 ? "pr-8" : ""}`}
                  >
                    <span className={item.bottomColor}>{item.label}</span>
                    <span className="text-[#ef3f33]">+</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* CROSS STRIP END */}
      </section>
      {/* MODERN BRAND SECTION END */}
    </>
  );
}

export default Home;
