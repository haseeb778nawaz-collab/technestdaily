
import Script from "next/script";

type Props = { name: string; className?: string };

export function AdSlot({ name, className = "" }: Props) {
  const isHomepageBanner = name === "Homepage in-content banner";
  const isNativeBanner = name === "Homepage native banner";

  return (
    <div className={`ad-slot ${className}`} aria-label="Advertisement">
      <span className="ad-label">ADVERTISEMENT</span>

      {isHomepageBanner ? (
        <div className="ad-code-area">
          <Script id="adsterra-banner-options" strategy="afterInteractive">
            {`
              window.atOptions = {
                'key': 'e3a01881b31f5f36bef7c6974f8eabce',
                'format': 'iframe',
                'height': 90,
                'width': 728,
                'params': {}
              };
            `}
          </Script>
          <Script
            id="adsterra-banner"
            src="https://bicea.org/22/e3a01881b31f5f36bef7c6974f8eabce"
            strategy="afterInteractive"
            data-cfasync="false"
          />
        </div>
      ) : isNativeBanner ? (
        <div className="ad-code-area">
          <Script
            id="adsterra-native-banner"
            src="https://bicea.org/21/9cb4297760accb123dc01203c29cf41b"
            strategy="afterInteractive"
            data-cfasync="false"
          />
          <div id="container-9cb4297760accb123dc01203c29cf41b" />
        </div>
      ) : (
        <div className="ad-placeholder">
          <span className="ad-plus">＋</span>
          <span>
            <strong>{name} placement</strong>
            <small>Ad unit not configured yet</small>
          </span>
        </div>
      )}
    </div>
  );
}
