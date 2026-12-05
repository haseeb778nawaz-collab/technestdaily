
import Script from "next/script";

export function HomepageAdScripts() {
  return (
    <>
      <Script
        id="adsterra-popunder"
        src="https://afders.org/1/b4f7265d62f4406365d244d0200255ec"
        strategy="afterInteractive"
        data-cfasync="false"
      />

      <Script
        id="adsterra-social-bar"
        src="https://bicea.org/14/3857786bc79cd8ec2eaa600b92f251e7"
        strategy="afterInteractive"
        data-cfasync="false"
      />
    </>
  );
}
