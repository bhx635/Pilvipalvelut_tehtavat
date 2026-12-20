// Demokirjautuminen: käytetään, kun Firebase-avaimia ei ole asetettu.
// Kirjautuminen ja suosikit tallennetaan vain selaimen localStorageen.
export const TESTI_EMAIL = 'testi@esimerkki.fi'
export const TESTI_SALASANA = 'ss1234'

const KAYTTAJA_AVAIN = 'drinkkipaja-demo-kayttaja'
const suosikkiAvain = (uid) => `drinkkipaja-demo-suosikit-${uid}`

function lue(avain, oletus) {
  try {
    const arvo = localStorage.getItem(avain)
    return arvo ? JSON.parse(arvo) : oletus
  } catch {
    return oletus
  }
}

function kirjoita(avain, arvo) {
  try {
    localStorage.setItem(avain, JSON.stringify(arvo))
  } catch {
    // Tallennus ei ole käytettävissä (esim. yksityinen selausikkuna)
  }
}

export function demoNykyinenKayttaja() {
  return lue(KAYTTAJA_AVAIN, null)
}

export async function demoKirjaudu(email, salasana) {
  if (email.trim().toLowerCase() !== TESTI_EMAIL || salasana !== TESTI_SALASANA) {
    const virhe = new Error('Väärä tunnus')
    virhe.code = 'auth/invalid-credential'
    throw virhe
  }
  const kayttaja = { uid: 'demo-testi', email: TESTI_EMAIL }
  kirjoita(KAYTTAJA_AVAIN, kayttaja)
  return kayttaja
}

export async function demoKirjauduUlos() {
  try {
    localStorage.removeItem(KAYTTAJA_AVAIN)
  } catch {
    // ei tehdä mitään
  }
}

export async function demoHaeSuosikit(uid) {
  return lue(suosikkiAvain(uid), [])
}

export async function demoTallennaSuosikit(uid, suosikit) {
  kirjoita(suosikkiAvain(uid), suosikit)
}
