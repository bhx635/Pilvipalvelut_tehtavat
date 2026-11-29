export function getConsent(): boolean | null {
  const value = localStorage.getItem("consent");
  if (value === null) return null;
  return value === "true";
}

function setConsent(value: boolean) {
  localStorage.setItem("consent", value.toString());
}

export default function ConsentBanner() {
  if (getConsent() !== null) return null;

  const acceptAnalytics = () => {
    setConsent(true);
    window.location.reload();
  };

  const declineAnalytics = () => {
    setConsent(false);
    window.location.reload();
  };

  return (
    <aside className="consent-banner" role="dialog" aria-label="Analytiikkasuostumus">
      <p>
        Tämä sovellus käyttää anonyymiä analytiikkaa sovelluksen teknisen toimivuuden
        ja käytettävyyden arviointiin.
      </p>
      <div>
        <button type="button" onClick={acceptAnalytics}>Hyväksy analytiikka</button>
        <button type="button" onClick={declineAnalytics}>Hylkää</button>
      </div>
    </aside>
  );
}
