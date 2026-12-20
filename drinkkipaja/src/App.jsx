import { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { collection, deleteDoc, doc, getDocs, setDoc } from 'firebase/firestore'

import { auth, db, firebaseKaytossa } from './firebase.js'
import {
  haeAlkoholitonSatunnainen,
  haeNimella,
  haeSatunnainen,
  tiivista
} from './api.js'
import {
  demoHaeSuosikit,
  demoKirjaudu,
  demoKirjauduUlos,
  demoNykyinenKayttaja,
  demoTallennaSuosikit
} from './demoAuth.js'
import AuthForm from './AuthForm.jsx'
import DrinkCard from './DrinkCard.jsx'
import Report from './Report.jsx'

const sivut = [
  { id: 'etusivu', nimi: 'Etusivu' },
  { id: 'drinkit', nimi: 'Drinkit' },
  { id: 'suosikit', nimi: 'Suosikit' },
  { id: 'raportti', nimi: 'Raportti' }
]

function App() {
  const [sivu, setSivu] = useState('etusivu')
  const [kayttaja, setKayttaja] = useState(() =>
    firebaseKaytossa ? null : demoNykyinenKayttaja()
  )
  const [authLataa, setAuthLataa] = useState(firebaseKaytossa)

  const [drinkit, setDrinkit] = useState([])
  const [hakusana, setHakusana] = useState('')
  const [lataa, setLataa] = useState(false)
  const [virhe, setVirhe] = useState('')

  const [suosikit, setSuosikit] = useState([])
  const [viesti, setViesti] = useState('')

  // Seurataan kirjautumistilaa
  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(auth, (user) => {
      setKayttaja(user)
      setAuthLataa(false)
      setSuosikit([])
    })
  }, [])

  // Haetaan kirjautuneen käyttäjän suosikit (Firestore tai demotila)
  useEffect(() => {
    if (!kayttaja) return
    let aktiivinen = true

    const haku = db
      ? getDocs(collection(db, 'users', kayttaja.uid, 'drinkFavorites')).then(
          (tulos) => tulos.docs.map((d) => d.data())
        )
      : demoHaeSuosikit(kayttaja.uid)

    haku
      .then((lista) => {
        if (aktiivinen) setSuosikit(lista)
      })
      .catch(() => {
        if (aktiivinen) setViesti('Suosikkien lataaminen epäonnistui.')
      })

    return () => {
      aktiivinen = false
    }
  }, [kayttaja])

  function vaihdaSivu(id) {
    setSivu(id)
    setViesti('')
  }

  async function suoritaHaku(hakufunktio) {
    setLataa(true)
    setVirhe('')
    setViesti('')
    try {
      const tulos = await hakufunktio()
      const lista = Array.isArray(tulos) ? tulos : tulos ? [tulos] : []
      setDrinkit(lista)
      if (lista.length === 0) setVirhe('Drinkkejä ei löytynyt. Kokeile toista hakua.')
    } catch {
      setDrinkit([])
      setVirhe('Drinkkien haku epäonnistui. Yritä uudelleen.')
    } finally {
      setLataa(false)
    }
  }

  function haeHakusanalla(e) {
    e.preventDefault()
    const sana = hakusana.trim()
    if (!sana) return
    suoritaHaku(async () => (await haeNimella(sana)).slice(0, 6))
  }

  async function demoKirjautuminen(email, salasana) {
    const user = await demoKirjaudu(email, salasana)
    setKayttaja(user)
    setViesti('Kirjauduit sisään.')
  }

  async function tallennaSuosikki(drinkki) {
    if (!kayttaja) return
    const tiedot = tiivista(drinkki)
    const uudet = [...suosikit.filter((d) => d.idDrink !== tiedot.idDrink), tiedot]
    try {
      if (db) {
        await setDoc(
          doc(db, 'users', kayttaja.uid, 'drinkFavorites', tiedot.idDrink),
          tiedot
        )
      } else {
        await demoTallennaSuosikit(kayttaja.uid, uudet)
      }
      setSuosikit(uudet)
      setViesti(`${tiedot.strDrink} tallennettu suosikkeihin.`)
    } catch {
      setViesti('Tallentaminen epäonnistui.')
    }
  }

  async function poistaSuosikki(id) {
    if (!kayttaja) return
    const uudet = suosikit.filter((d) => d.idDrink !== String(id))
    try {
      if (db) {
        await deleteDoc(doc(db, 'users', kayttaja.uid, 'drinkFavorites', String(id)))
      } else {
        await demoTallennaSuosikit(kayttaja.uid, uudet)
      }
      setSuosikit(uudet)
      setViesti('Drinkki poistettu suosikeista.')
    } catch {
      setViesti('Poistaminen epäonnistui.')
    }
  }

  async function kirjauduUlos() {
    try {
      if (auth) {
        await signOut(auth)
      } else {
        await demoKirjauduUlos()
        setKayttaja(null)
        setSuosikit([])
      }
      vaihdaSivu('etusivu')
    } catch {
      setViesti('Uloskirjautuminen epäonnistui.')
    }
  }

  const suosikkiIdt = new Set(suosikit.map((d) => d.idDrink))

  return (
    <>
      <a href="#sisalto" className="ohituslinkki">Siirry sisältöön</a>

      <header className="ylatunniste">
        <div className="ylatunniste-sisalto">
          <button className="logo" onClick={() => vaihdaSivu('etusivu')}>
            Drinkki<span>paja</span>
          </button>

          <nav aria-label="Päävalikko">
            <ul>
              {sivut.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => vaihdaSivu(s.id)}
                    aria-current={sivu === s.id ? 'page' : undefined}
                  >
                    {s.nimi}
                  </button>
                </li>
              ))}
              {!authLataa && (
                <li>
                  {kayttaja ? (
                    <button onClick={kirjauduUlos}>Kirjaudu ulos</button>
                  ) : (
                    <button
                      onClick={() => vaihdaSivu('kirjautuminen')}
                      aria-current={sivu === 'kirjautuminen' ? 'page' : undefined}
                    >
                      Kirjaudu
                    </button>
                  )}
                </li>
              )}
            </ul>
          </nav>
        </div>
      </header>

      <main id="sisalto">
        {kayttaja && (
          <p className="kayttajatieto">Kirjautunut: {kayttaja.email}</p>
        )}

        <p role="status" aria-live="polite" className="viesti">{viesti}</p>

        {sivu === 'etusivu' && (
          <section className="sankari">
            <div className="sankari-teksti">
              <p className="ylaotsikko">Uusi drinkki joka kerta</p>
              <h1>Sekoita jotain uutta tänä iltana.</h1>
              <p>
                Drinkkipajasta löydät satunnaisia drinkkireseptejä ympäri maailmaa,
                myös alkoholittomia vaihtoehtoja. Kirjaudu sisään, niin voit
                tallentaa lempidrinkkisi omalle listallesi.
              </p>
              <div className="sankari-napit">
                <button className="nappi" onClick={() => vaihdaSivu('drinkit')}>
                  Löydä drinkki
                </button>
                {!kayttaja && (
                  <button
                    className="nappi nappi-toissijainen"
                    onClick={() => vaihdaSivu('kirjautuminen')}
                  >
                    Kirjaudu sisään
                  </button>
                )}
              </div>
            </div>
            <div className="sankari-kuvio" aria-hidden="true">
              <span className="kupla k1" />
              <span className="kupla k2" />
              <span className="kupla k3" />
              <span className="lasi" />
            </div>
          </section>
        )}

        {sivu === 'drinkit' && (
          <section>
            <h1>Löydä drinkki</h1>

            <div className="paneeli hakupaneeli">
              <div className="hakunapit">
                <button
                  className="nappi"
                  onClick={() => suoritaHaku(haeSatunnainen)}
                  disabled={lataa}
                >
                  Satunnainen drinkki
                </button>
                <button
                  className="nappi nappi-toissijainen"
                  onClick={() => suoritaHaku(haeAlkoholitonSatunnainen)}
                  disabled={lataa}
                >
                  Satunnainen alkoholiton
                </button>
              </div>

              <form onSubmit={haeHakusanalla} className="hakulomake" role="search">
                <label htmlFor="haku">Hae nimellä (esim. mojito)</label>
                <div className="hakurivi">
                  <input
                    id="haku"
                    type="search"
                    value={hakusana}
                    onChange={(e) => setHakusana(e.target.value)}
                  />
                  <button type="submit" className="nappi" disabled={lataa}>
                    Hae
                  </button>
                </div>
              </form>
            </div>

            <p role="status" aria-live="polite" className={virhe ? 'virhe' : ''}>
              {lataa ? 'Haetaan drinkkejä...' : virhe}
            </p>

            {!kayttaja && drinkit.length > 0 && (
              <p className="vihje">Kirjaudu sisään tallentaaksesi suosikkeja.</p>
            )}

            <div className="korttiruudukko">
              {drinkit.map((d) => (
                <DrinkCard
                  key={d.idDrink}
                  drinkki={d}
                  onTallenna={kayttaja ? tallennaSuosikki : null}
                  onSuosikki={suosikkiIdt.has(String(d.idDrink))}
                />
              ))}
            </div>
          </section>
        )}

        {sivu === 'suosikit' && (
          <section>
            <h1>Omat suosikit</h1>
            {!kayttaja ? (
              <p>Kirjaudu sisään nähdäksesi suosikkisi.</p>
            ) : suosikit.length === 0 ? (
              <p>Et ole vielä tallentanut drinkkejä. Käy hakemassa ensimmäinen Drinkit-sivulta!</p>
            ) : (
              <div className="korttiruudukko">
                {suosikit.map((d) => (
                  <DrinkCard key={d.idDrink} drinkki={d} onPoista={poistaSuosikki} />
                ))}
              </div>
            )}
          </section>
        )}

        {sivu === 'kirjautuminen' &&
          (kayttaja ? (
            <section className="paneeli lomake-paneeli">
              <h1>Olet kirjautunut sisään</h1>
              <p>{kayttaja.email}</p>
            </section>
          ) : (
            <AuthForm onDemoKirjaudu={demoKirjautuminen} />
          ))}

        {sivu === 'raportti' && <Report />}
      </main>

      <footer className="alatunniste">
        <p>Drinkkipaja · Harjoitustyö 2026 · Reseptit: TheCocktailDB</p>
        <p>Nauti alkoholijuomista vastuullisesti.</p>
      </footer>
    </>
  )
}

export default App
