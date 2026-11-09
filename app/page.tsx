import { HomeExperience } from "@/components/home/HomeExperience";

export default function Home() {
  return (
    <>
      {/* Elements wait hidden for their intro; without JavaScript, show them. */}
      <noscript>
        <style>
          {
            "[data-intro],[data-nav-item],[data-hero-end]>*{visibility:visible!important}"
          }
        </style>
      </noscript>
      <HomeExperience />
    </>
  );
}
