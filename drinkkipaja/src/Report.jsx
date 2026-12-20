import pagespeedMobiili from './assets/pagespeed-mobiili.png'
import pagespeedTietokone from './assets/pagespeed-tietokone.png'
import wave from './assets/wave.png'
import mobiilinakyma from './assets/mobiilinakyma.jpg'

function Report() {
  return (
    <section className="raportti">
      <h1>Raportti</h1>

      <p>
        Drinkkipaja on harjoitustyönä tehty React-sovellus, jossa käyttäjä voi
        hakea drinkkireseptejä TheCocktailDB-rajapinnasta, luoda tunnuksen ja
        tallentaa suosikkidrinkkinsä Firebase Firestoreen.
      </p>

      <h2>Toteutus ja rakenne</h2>
      <ul>
        <li><strong>App.jsx</strong> – sivujen vaihto, kirjautumistila ja suosikkien hallinta</li>
        <li><strong>api.js</strong> – TheCocktailDB-rajapinnan kutsut (satunnainen, alkoholiton, haku nimellä)</li>
        <li><strong>DrinkCard.jsx</strong> – yksittäisen drinkin kortti: kuva, tiedot, ainesosat ja ohje</li>
        <li><strong>AuthForm.jsx</strong> – kirjautumislomake</li>
        <li><strong>demoAuth.js</strong> – demokirjautuminen ja suosikkien tallennus selaimeen</li>
        <li><strong>firebase.js</strong> – Firebase-yhteys, asetukset ympäristömuuttujista</li>
        <li><strong>Report.jsx</strong> – tämä raporttisivu</li>
      </ul>

      <h2>Kirjautuminen ja pilvipalvelut</h2>
      <p>
        Julkaistussa versiossa kirjautuminen on demototeutus samaan tapaan kuin
        viikkotehtävissä: sisään pääsee testitunnuksella ja suosikit tallentuvat
        selaimen localStorageen. Koodissa on valmiina myös Firebase-toteutus,
        joka otetaan käyttöön automaattisesti, kun Firebase-avaimet asetetaan.
      </p>
      <p>
        Firebase-versiossa kirjautuminen tehdään Firebase Authenticationin
        sähköposti- ja salasanakirjautumisella. Suosikit tallennetaan Firestoreen polkuun
        <code> users/&#123;uid&#125;/drinkFavorites</code>. Firestoren säännöt
        sallivat lukemisen ja kirjoittamisen vain silloin, kun kirjautuneen
        käyttäjän tunniste on sama kuin polun käyttäjätunniste, joten kukaan ei
        näe toisten suosikkeja.
      </p>
      <p>
        Firebase-asetukset eivät ole lähdekoodissa, vaan ne luetaan
        ympäristömuuttujista. GitHub Actions -työnkulku rakentaa sovelluksen
        ja hakee arvot repositorion Secrets-asetuksista.
      </p>

      <h2>Testitunnus</h2>
      <p>
        Sovellusta voi kokeilla testitunnuksella <strong>testi@esimerkki.fi</strong>,
        salasana <strong>ss1234</strong>. Kirjautumissivulla on myös painike,
        joka täyttää tunnuksen valmiiksi.
      </p>

      <h2>Responsiivisuus</h2>
      <p>
        Asettelu on tehty CSS Gridillä ja Flexboxilla. Alle 760 pikselin
        levyisellä näytöllä navigaatio keskitetään, etusivun kuvio siirtyy
        tekstin yläpuolelle ja drinkkikortit näytetään yhdessä sarakkeessa.
        Testasin sivua tietokonenäkymässä ja mobiilinäkymässä (375 × 812 px).
      </p>
      <figure>
        <img src={mobiilinakyma} alt="Drinkkipajan Drinkit-sivu mobiilinäkymässä" width="281" height="608" />
        <figcaption>Kuva 1. Drinkit-sivu ja mojito-haku mobiilinäkymässä.</figcaption>
      </figure>

      <h2>Toiminnallinen testaus</h2>
      <table>
        <thead>
          <tr><th>Testi</th><th>Tulos</th></tr>
        </thead>
        <tbody>
          <tr><td>Satunnaisen drinkin haku</td><td>Toimii</td></tr>
          <tr><td>Haku nimellä (mojito)</td><td>Toimii</td></tr>
          <tr><td>Navigointi sivujen välillä</td><td>Toimii</td></tr>
          <tr><td>Kirjautuminen testitunnuksella</td><td>Toimii</td></tr>
          <tr><td>Suosikin tallennus ja poisto</td><td>Toimii</td></tr>
          <tr><td>Uloskirjautuminen</td><td>Toimii</td></tr>
          <tr><td>Mobiilinäkymä</td><td>Toimii</td></tr>
        </tbody>
      </table>

      <h2>Latausnopeus</h2>
      <p>
        Testasin sivun Google PageSpeed Insights -työkalulla 20.12.2026.
        Sekä mobiili- että tietokonetestissä kaikki neljä osa-aluetta saivat
        100/100 pistettä. Mobiilitestissä ensimmäinen sisältö latautui 0,9
        sekunnissa.
      </p>
      <figure>
        <img src={pagespeedMobiili} alt="PageSpeed Insights mobiilitulos: kaikki osa-alueet 100" width="1201" height="510" />
        <figcaption>Kuva 2. PageSpeed Insights, mobiili.</figcaption>
      </figure>
      <figure>
        <img src={pagespeedTietokone} alt="PageSpeed Insights tietokonetulos: kaikki osa-alueet 100" width="1201" height="510" />
        <figcaption>Kuva 3. PageSpeed Insights, tietokone.</figcaption>
      </figure>
      <p>
        Kehityskohteena PageSpeed ehdotti käyttämättömän JavaScriptin
        vähentämistä. Suurin osa koodista on Firebase-kirjastoa, jonka voisi
        jatkossa ladata vasta tarvittaessa.
      </p>

      <h2>Saavutettavuus</h2>
      <p>
        Testasin saavutettavuuden WAVE-työkalulla. Virheitä ja kontrastivirheitä
        oli 0 ja AIM-pisteet 10/10. Työkalu antoi yhden huomautuksen
        mahdollisesta otsikosta etusivun pienessä yläotsikkotekstissä, joka on
        tarkoituksella tavallinen kappale.
      </p>
      <figure>
        <img src={wave} alt="WAVE-tulos: 0 virhettä, 0 kontrastivirhettä, AIM 10/10" width="440" height="680" />
        <figcaption>Kuva 4. WAVE-saavutettavuustestin tulos.</figcaption>
      </figure>
      <p>
        Sivulla on käytetty semanttisia elementtejä (header, nav, main, footer),
        lomakekentillä on label-tekstit, nykyinen sivu merkitään
        aria-current-määritteellä ja ilmoitukset luetaan ruudunlukijalle
        aria-live-alueen avulla. Sivulla on myös ohituslinkki sisältöön ja
        animaatiot pysähtyvät, jos käyttäjä on valinnut vähennetyn liikkeen.
      </p>

      <h2>Yhteenveto</h2>
      <p>
        Harjoitustyössä yhdistin React-sovelluksen, avoimen REST-rajapinnan ja
        kirjautumisen ja suosikkien tallennuksen. Käytin tekoälyä (Claude) apuna koodin
        kirjoittamisessa ja testauksessa.
      </p>
    </section>
  )
}

export default Report
