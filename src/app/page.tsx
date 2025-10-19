import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-[100svh] overflow-x-hidden">
      <Header />
      <main className="pt-16 sm:pt-20">
        {/* HERO */}
        <section id="home" className="relative h-[65svh] sm:h-[78svh] md:h-[90svh] overflow-hidden">
          {/* Hero Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/assets/hero-tech.jpg"
              alt="Technology Background"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-gray-900/75"></div>
          </div>

          {/* Ambient Background Elements */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[size:36px_36px] md:bg-[size:40px_40px]"></div>
            <div className="absolute top-1/4 -left-24 w-[360px] h-[360px] sm:w-[420px] sm:h-[420px] md:w-[500px] md:h-[500px] bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-[100px] md:blur-[120px] animate-float motion-reduce:animate-none opacity-60"></div>
            <div className="absolute -bottom-40 -right-24 w-[360px] h-[360px] sm:w-[420px] sm:h-[420px] md:w-[500px] md:h-[500px] bg-gradient-to-r from-accent/20 to-primary/20 rounded-full blur-[100px] md:blur-[120px] animate-float-delayed motion-reduce:animate-none opacity-60"></div>
          </div>

          {/* Content Container */}
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Left Column - Text Content */}
                <div className="relative z-10 animate-fade-in-up motion-reduce:animate-none">
                  <div className="relative max-w-xl">
                    <div className="mb-4 sm:mb-6 inline-block">
                      <div className="relative">
                        <span className="absolute inset-0 bg-gradient-to-r from-primary to-accent blur-lg opacity-30"></span>
                        <span className="relative inline-block px-3 py-1 sm:px-4 bg-white/10 backdrop-blur-sm rounded-full text-xs sm:text-sm font-medium text-white">
                          Welcome to Prosoft
                        </span>
                      </div>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white mb-4 sm:mb-6 leading-tight">
                      <span className="block">Driving</span>
                      <span className="block">Digital</span>
                      <span className="block bg-gradient-to-r from-primary via-white to-accent bg-clip-text text-transparent animate-gradient-text motion-reduce:animate-none">
                        Transformation
                      </span>
                    </h1>
                    <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-xl mb-6 sm:mb-8 leading-relaxed">
                      Transforming businesses through innovative digital solutions
                      and cutting-edge technology integration.
                    </p>
                    <div className="flex flex-wrap gap-3 sm:gap-4 items-center">
                      <a
                        href="#contact"
                        className="group relative px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-primary to-accent text-white text-xs sm:text-sm md:text-base font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20 whitespace-nowrap"
                      >
                        <div className="absolute inset-0 bg-white/20 group-hover:translate-y-12 transition-transform duration-300"></div>
                        <span className="relative flex items-center gap-2">
                          Contact Us
                          <svg className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </span>
                      </a>
                      <a
                        href="#about"
                        className="group px-4 sm:px-6 py-2.5 sm:py-3 bg-white/5 text-white text-xs sm:text-sm md:text-base font-semibold rounded-lg border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl backdrop-blur-sm whitespace-nowrap"
                      >
                        Learn More
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Column - 3D Grid Visual */}
                <div className="relative hidden lg:block">
                  <div className="relative aspect-square perspective-1000 scale-90">
                    <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-3 animate-float motion-reduce:animate-none transform-preserve-3d">
                      {[...Array(16)].map((_, i) => {
                        const imageIndex = (i % 4) + 1;
                        return (
                          <div
                            key={i}
                            className="glass-card transform transition-transform duration-500 hover:scale-110 hover:shadow-2xl group"
                            style={{
                              transform: `translateZ(${Math.random() * 60}px)`,
                              animationDelay: `${i * 0.1}s`
                            }}
                          >
                            <div className="absolute inset-0 rounded-lg overflow-hidden">
                              <Image
                                src={`/assets/panels/panel-tech${imageIndex}.jpg`}
                                alt={`Tech Panel ${imageIndex}`}
                                fill
                                sizes="(min-width: 1024px) 25vw, 0vw"
                                className="object-cover opacity-80"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator – hide on very small screens */}
          <div className="hidden sm:block absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 animate-bounce motion-reduce:animate-none">
            <div className="flex flex-col items-center gap-2">
              <div className="w-[2px] h-8 bg-gradient-to-b from-white/40 to-transparent rounded-full"></div>
              <span className="text-white/60 text-xs sm:text-sm">Scroll</span>
            </div>
          </div>
        </section>

        {/* ABOUT & SERVICES */}
        <section id="about" className="relative overflow-hidden bg-white">
          {/* Background Pattern */}
          <div className="absolute inset-0 -z-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(220,38,38,0.05) 1px, transparent 0)",
                backgroundSize: "28px 28px",
              }}
            ></div>
          </div>

          {/* Main Content */}
          <div className="relative py-12 sm:py-16">
            <div className="container mx-auto px-4 sm:px-6">
              {/* Overview Section */}
              <div className="relative mb-12 sm:mb-16">
                <div className="absolute -left-40 -top-40 w-56 h-56 sm:w-80 sm:h-80 bg-primary/10 rounded-full blur-[90px]"></div>
                <div className="absolute -right-40 -bottom-40 w-56 h-56 sm:w-80 sm:h-80 bg-primary/10 rounded-full blur-[90px]"></div>

                {/* Image LEFT + Text RIGHT */}
                <div className="grid lg:grid-cols-2 gap-8 md:gap-10 items-center">
                  {/* IMAGE LEFT */}
                  <div className="relative order-1 lg:order-none">
                    <Image
                      src="/assets/about-prosoft.jpg"
                      alt="About Prosoft"
                      width={900}
                      height={600}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="w-full h-auto rounded-2xl shadow-2xl object-cover"
                      priority
                    />
                  </div>

                  {/* TEXT RIGHT */}
                  <div className="space-y-5 sm:space-y-6">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                      Empowering Digital Excellence
                    </h2>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                      Prosoft Technologies Limited (Prosoft) delivers comprehensive IT and digital solutions designed to provide clients with exceptional quality and performance. Its extensive range of services covers IT Advisory, Systems Integration, Network and Telecom Design &amp; Implementation, ERP/CRM/SCM Implementation and Support, Cloud Computing, Software Engineering, Database Administration and Maintenance, Data Warehousing and Business Intelligence (BI), Big Data and Advanced Analytics, System Administration, GIS/LIS Implementation, Digitized Document Management, Server Hardware Installation and Maintenance, and Cybersecurity solutions — including Network, Application, Cloud, and Information Security, as well as IAM and Endpoint Security.
                    </p>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                      When business processes grow more complex, specialized expertise becomes essential to integrate systems and solutions across diverse platforms while meeting an organization's unique needs. Backed by a team of seasoned professionals in engineering, financial accounting, banking, HRMS/HCM, supply chain, business analysis, project management, and various IT disciplines, Prosoft delivers fully integrated IT solutions and projects of any scale or complexity.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Services Grid (unchanged structure; mobile spacing refined) */}
            <div className="container mx-auto px-4 sm:px-6 mt-16 md:mt-24">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl"></div>
                <div className="relative glass-card backdrop-blur-sm rounded-3xl p-6 sm:p-8 md:p-12 border border-primary/10">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {[
                      {
                        icon: (
                          <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                          </svg>
                        ),
                        title: "Systems Integration",
                        description: "Seamlessly connect and optimize your business systems for maximum efficiency and performance."
                      },
                      {
                        icon: (
                          <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                          </svg>
                        ),
                        title: "Cloud Computing",
                        description: "Leverage the power of cloud technology to scale your business and enhance operational flexibility."
                      },
                      {
                        icon: (
                          <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        ),
                        title: "Cybersecurity",
                        description: "Protect your digital assets with our comprehensive security solutions and best practices."
                      },
                      {
                        icon: (
                          <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        ),
                        title: "Digital Transformation",
                        description: "Transform your business with cutting-edge digital solutions and strategies."
                      },
                      {
                        icon: (
                          <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                          </svg>
                        ),
                        title: "Data Analytics",
                        description: "Turn your data into actionable insights with our advanced analytics solutions."
                      },
                      {
                        icon: (
                          <svg className="w-7 h-7 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        ),
                        title: "IT Infrastructure",
                        description: "Build robust and scalable IT infrastructure tailored to your business needs."
                      }
                    ].map((service, index) => (
                      <div key={index} className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl transform transition-transform group-hover:scale-105"></div>
                        <div className="relative p-5 sm:p-6 bg-white backdrop-blur-sm rounded-xl border border-primary/10 hover:border-primary/20 transition-all">
                          <div className="text-primary group-hover:text-accent transition-colors">
                            {service.icon}
                          </div>
                          <h3 className="mt-3 sm:mt-4 text-lg md:text-xl font-semibold text-slate-800">
                            {service.title}
                          </h3>
                          <p className="mt-2 text-slate-600 text-sm sm:text-base">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Additional Info Cards */}
                  <div className="mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-primary/5 transform rotate-1 rounded-xl transition-transform group-hover:rotate-2"></div>
                      <div className="relative p-5 sm:p-6 bg-white backdrop-blur-sm rounded-xl border border-primary/10">
                        <p className="text-base text-slate-700 leading-relaxed">
                          When business processes grow more complex, specialized expertise becomes essential. Our team of seasoned professionals delivers fully integrated IT solutions and projects of any scale or complexity.
                        </p>
                      </div>
                    </div>
                    <div className="relative group">
                      <div className="absolute inset-0 bg-accent/5 transform -rotate-1 rounded-xl transition-transform group-hover:-rotate-2"></div>
                      <div className="relative p-5 sm:p-6 bg-white backdrop-blur-sm rounded-xl border border-primary/10">
                        <p className="text-base text-slate-700 leading-relaxed">
                          We partner with you to design tailored technology transformation strategies that address your unique challenges, empowering you to leverage innovation and optimize your operational environment.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* THREE-IMAGE STRIP */}
            <div className="container mx-auto px-4 sm:px-6 pt-6 pb-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                <div className="rounded-xl overflow-hidden shadow-md bg-white">
                  <Image
                    src="/assets/strip/team-strip-1.jpg"
                    alt="Consulting 1"
                    width={800}
                    height={500}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-40 sm:h-56 md:h-64 object-cover"
                    priority
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-md bg-white">
                  <Image
                    src="/assets/strip/team-strip-2.jpg"
                    alt="Consulting 2"
                    width={800}
                    height={500}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-40 sm:h-56 md:h-64 object-cover"
                    priority
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-md bg-white">
                  <Image
                    src="/assets/strip/team-strip-3.jpg"
                    alt="Consulting 3"
                    width={800}
                    height={500}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-40 sm:h-56 md:h-64 object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* YOUR IDEAL TEAM — responsive cards */}
        <section className="py-16 sm:py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-accent mb-10 sm:mb-14">
              Your Ideal Team
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
              {/* Card 1 — purple */}
              <div className="relative">
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-accent/30 via-accent/10 to-primary/30 blur"></div>
                <div className="relative rounded-2xl bg-gradient-to-b from-[#4B245E] to-[#5C2D75] text-white p-5 sm:p-7 shadow-lg">
                  <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white/90 text-accent text-sm sm:text-base font-bold mb-3 sm:mb-4">
                    1
                  </span>
                  <p className="text-base leading-relaxed">
                    Elect Prosoft to harness advanced IT expertise and comprehensive
                    services, spanning design, configuration, and deployment.
                  </p>
                </div>
              </div>

              {/* Card 2 — white */}
              <div className="relative">
                <div className="rounded-2xl bg-white p-5 sm:p-7 shadow-lg border border-accent/10">
                  <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-accent/10 text-accent text-sm sm:text-base font-bold mb-3 sm:mb-4">
                    2
                  </span>
                  <p className="text-base text-slate-800 leading-relaxed">
                    Working with Prosoft means leveraging cutting-edge technologies,
                    accelerating product development, and quantifying the impact of
                    every action you take.
                  </p>
                </div>
              </div>

              {/* Card 3 — purple */}
              <div className="relative">
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/30 via-accent/10 to-accent/30 blur"></div>
                <div className="relative rounded-2xl bg-gradient-to-b from-[#4B245E] to-[#5C2D75] text-white p-5 sm:p-7 shadow-lg">
                  <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white/90 text-accent text-sm sm:text-base font-bold mb-3 sm:mb-4">
                    3
                  </span>
                  <p className="text-base leading-relaxed">
                    We create a partnership with you to quickly develop and deploy
                    resilient IT solutions, grow your capabilities and drive your
                    journey to full-scale business transformation.
                  </p>
                </div>
              </div>

              {/* Card 4 — white */}
              <div className="relative">
                <div className="rounded-2xl bg-white p-5 sm:p-7 shadow-lg border border-accent/10">
                  <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-accent/10 text-accent text-sm sm:text-base font-bold mb-3 sm:mb-4">
                    4
                  </span>
                  <p className="text-base text-slate-800 leading-relaxed">
                    By choosing Prosoft, you will be gaining the expertise of seasoned
                    professionals who apply proven tools and methodologies to deliver
                    exceptional results.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR APPROACH — responsive timeline + sticky image (lg+) */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold text-accent mb-12 sm:mb-16">
              Our Approach
            </h2>

            <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
              {/* LEFT: timeline */}
              <ol className="relative space-y-8 sm:space-y-10">
                <span className="hidden md:block pointer-events-none absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent/30 to-primary/30" />

                <li className="relative md:pl-14">
                  <span className="hidden md:flex absolute left-0 top-1 h-8 w-8 items-center justify-center rounded-full bg-accent text-white font-semibold shadow-md">
                    1
                  </span>
                  <div className="rounded-xl border border-accent/10 bg-white p-5 sm:p-6 shadow-sm hover:shadow-md transition">
                    <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                      Our certified professionals bring extensive expertise in
                      designing, configuring, and implementing well-architected,
                      fully integrated IT/Digital solutions. We begin with an in-depth
                      discovery session to thoroughly understand your objectives and
                      assess your environment — identifying challenges, goals, and
                      unique needs. From there, we design and document a tailored
                      solution, guide you through operational transitions, and remain
                      engaged until your system performs optimally and your
                      organization achieves a seamless adoption.
                    </p>
                  </div>
                </li>

                <li className="relative md:pl-14">
                  <span className="hidden md:flex absolute left-0 top-1 h-8 w-8 items-center justify-center rounded-full bg-primary text-white font-semibold shadow-md">
                    2
                  </span>
                  <div className="rounded-xl border border-accent/10 bg-white p-5 sm:p-6 shadow-sm hover:shadow-md transition">
                    <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                      We believe collaboration is key to delivering solutions that
                      not only meet but exceed client expectations. Our clients are
                      active partners in the process, ensuring their vision is fully
                      realized. To support this team-driven approach, we follow a
                      structured process that ensures smooth coordination and
                      consistently successful project outcomes.
                    </p>
                  </div>
                </li>
              </ol>

              {/* RIGHT: sticky image panel only on lg+ */}
              <div className="relative lg:sticky lg:top-24 mt-6 lg:mt-0">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-accent/10">
                  <Image
                    src="/assets/approach.jpg"
                    alt="Collaborative delivery approach"
                    width={1200}
                    height={900}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-60 sm:h-80 md:h-[26rem] lg:h-[30rem] object-cover"
                    priority
                  />
                </div>
                <div className="absolute -inset-4 -z-10 rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-r from-accent/10 to-primary/10 blur-2xl" />
              </div>
            </div>
          </div>
        </section>

        <div id="contact" />
        <Footer />
      </main>
    </div>
  );
}
