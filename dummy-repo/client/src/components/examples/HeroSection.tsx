import { HeroSection } from "../HeroSection";

export default function HeroSectionExample() {
  return (
    <HeroSection
      onGetStarted={() => console.log("Get started clicked")}
      onViewHistory={() => console.log("View history clicked")}
    />
  );
}
