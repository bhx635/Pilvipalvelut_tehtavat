import { useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth'
import { auth, firebaseKaytossa } from './firebase.js'
import { TESTI_EMAIL, TESTI_SALASANA } from './demoAuth.js'

const virheet = {
  'auth/invalid-credential': 'Sähköposti tai salasana on väärin.',
  'auth/email-already-in-use': 'Tällä sähköpostilla on jo tunnus.',
  'auth/weak-password': 'Salasanan pitää olla vähintään 6 merkkiä.',
  'auth/invalid-email': 'Sähköpostiosoite ei kelpaa.',
  'auth/too-many-requests': 'Liian monta yritystä. Yritä hetken päästä uudelleen.'
}

function AuthForm({ onDemoKirjaudu }) {
  const [tila, setTila] = useState('kirjaudu')
  const [email, setEmail] = useState('')
  const [salasana, setSalasana] = useState('')
  const [virhe, setVirhe] = useState('')
  const [lataa, setLataa] = useState(false)

  const rekisteroidy = tila === 'rekisteroidy'

  async function laheta(e) {
    e.preventDefault()
    setVirhe('')
    setLataa(true)
    try {
      if (!firebaseKaytossa) {
        await onDemoKirjaudu(email, salasana)
      } else if (rekisteroidy) {
        await createUserWithEmailAndPassword(auth, email, salasana)
      } else {
        await signInWithEmailAndPassword(auth, email, salasana)
      }
    } catch (err) {
      setVirhe(virheet[err.code] ?? 'Toiminto epäonnistui. Yritä uudelleen.')
    } finally {
      setLataa(false)
    }
  }

  return (
    <section className="paneeli lomake-paneeli">
      <h1>{rekisteroidy ? 'Luo tunnus' : 'Kirjaudu sisään'}</h1>

      {!rekisteroidy && (
        <div className="testitunnus">
          <h2>Testitunnus</h2>
          <p>
            Voit kokeilla sovellusta valmiilla testitunnuksella:
          </p>
          <dl>
            <dt>Sähköposti</dt>
            <dd>{TESTI_EMAIL}</dd>
            <dt>Salasana</dt>
            <dd>{TESTI_SALASANA}</dd>
          </dl>
          <button
            type="button"
            className="nappi nappi-toissijainen"
            onClick={() => {
              setEmail(TESTI_EMAIL)
              setSalasana(TESTI_SALASANA)
            }}
          >
            Täytä testitunnus
          </button>
        </div>
      )}

      <form onSubmit={laheta} className="lomake">
        <label htmlFor="email">Sähköposti</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="salasana">Salasana</label>
        <input
          id="salasana"
          type="password"
          autoComplete={rekisteroidy ? 'new-password' : 'current-password'}
          minLength={6}
          value={salasana}
          onChange={(e) => setSalasana(e.target.value)}
          required
        />

        <button type="submit" className="nappi" disabled={lataa}>
          {lataa ? 'Odota...' : rekisteroidy ? 'Luo tunnus' : 'Kirjaudu'}
        </button>
      </form>

      {virhe && <p role="alert" className="virhe">{virhe}</p>}

      {firebaseKaytossa && (
      <p className="vaihda">
        {rekisteroidy ? 'Onko sinulla jo tunnus?' : 'Eikö sinulla ole vielä tunnusta?'}{' '}
        <button
          type="button"
          className="linkkinappi"
          onClick={() => {
            setTila(rekisteroidy ? 'kirjaudu' : 'rekisteroidy')
            setVirhe('')
          }}
        >
          {rekisteroidy ? 'Kirjaudu sisään' : 'Luo tunnus'}
        </button>
      </p>
      )}
    </section>
  )
}

export default AuthForm
