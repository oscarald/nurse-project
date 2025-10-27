import Choose from "@/components/Choose";
import Find from "@/components/Find";
import Hero from "@/components/Hero";
import Information from "@/components/Information";
import Services from "@/components/Services";
export default function Home() {
  return (
    <div>
      <Hero />
      <Choose />
      <Information />
      <Services />
      <Find/>
    </div>
  );
}
