import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Recognition from "@/components/Recognition";
import Marquee from "@/components/Marquee";
import Problem from "@/components/Problem";
import WhatIsIt from "@/components/WhatIsIt";
import WhyWaitlist from "@/components/WhyWaitlist";
import WaitlistForm from "@/components/WaitlistForm";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Recognition />
        <Marquee text="Wij vrouwen, wij bouwen." />
        <Problem />
        <WhatIsIt />
        <WhyWaitlist />
        <WaitlistForm />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
