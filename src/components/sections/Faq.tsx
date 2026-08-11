"use client";

const FAQ_ITEMS = [
  {
    q: "What is AYM?",
    a: "AYM stands for Abubakry Yahaya Mayowa. It is my personal brand and the platform through which I share my journey around digital skills, personal development, entrepreneurship, and business opportunities.",
  },
  {
    q: "Who is AYM for?",
    a: "AYM is primarily built for students, beginners, and young individuals who want to develop useful digital skills, explore entrepreneurship, and begin building a stronger direction for their future.",
  },
  {
    q: "Do I need digital experience before starting?",
    a: "No. You don't need to already be an expert. The journey is designed to help beginners understand the fundamentals, develop practical skills, and improve through consistent learning and application.",
  },
  {
    q: "What will I learn?",
    a: "The AYM learning ecosystem covers areas such as digital marketing, content creation, copywriting, personal branding, graphic design, video editing, website creation, SEO, lead generation, AI tools, online business, and other practical digital skills.",
  },
  {
    q: "Is AYM just about learning digital skills?",
    a: "No. Skills are one part of the journey. The bigger goal is to help people learn, apply what they know, develop themselves, and understand how those skills can fit into a broader personal and business direction.",
  },
  {
    q: "How do I start?",
    a: "The first step is simply to reach out. Send a message through WhatsApp or submit the application form. From there, we can have a conversation about where you currently are, what you're looking for, and whether the journey is suitable for you.",
  },
  {
    q: "Do I have to quit school or my current work?",
    a: "No. The goal is to build alongside your current life, not automatically replace it. Students should continue taking their education seriously while developing additional skills and opportunities.",
  },
  {
    q: "Is this a guarantee of income?",
    a: "No. Learning a skill or joining an opportunity does not guarantee a specific income. Results depend on factors such as consistency, learning, execution, communication, effort, and individual circumstances. AYM focuses on providing direction, skills, guidance, and opportunities to learn and build.",
  },
];

export default function Faq() {
  return (
    <section className="relative z-20 w-full bg-black px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-3xl">

        <div className="mb-14 text-center">
          <span className="mb-7 block text-xs uppercase tracking-[0.35em] text-blue-400">
            Questions & Answers
          </span>

          <h2 className="text-lg uppercase tracking-widest text-white sm:text-2xl lg:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02]">

          {FAQ_ITEMS.map((item) => (
            <div
              key={item.q}
              className="border-b border-white/[0.06] px-6 py-7 last:border-b-0 sm:px-8"
            >
              <h3 className="mb-4 text-sm font-medium leading-6 text-white sm:text-base">
                {item.q}
              </h3>

              <p className="text-sm leading-7 text-zinc-400">
                {item.a}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}