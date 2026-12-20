// TheCocktailDB:n ilmainen REST-rajapinta (testiavain 1)
const API = 'https://www.thecocktaildb.com/api/json/v1/1'

async function hae(polku) {
  const vastaus = await fetch(`${API}/${polku}`)
  if (!vastaus.ok) throw new Error('Haku epäonnistui')
  const data = await vastaus.json()
  // Rajapinta palauttaa tyhjällä haulla joko null tai merkkijonon
  return Array.isArray(data.drinks) ? data.drinks : []
}

export async function haeSatunnainen() {
  const drinkit = await hae('random.php')
  return drinkit[0] ?? null
}

export async function haeAlkoholitonSatunnainen() {
  const lista = await hae('filter.php?a=Non_Alcoholic')
  if (lista.length === 0) return null
  const valittu = lista[Math.floor(Math.random() * lista.length)]
  const drinkit = await hae(`lookup.php?i=${valittu.idDrink}`)
  return drinkit[0] ?? null
}

export async function haeNimella(nimi) {
  return hae(`search.php?s=${encodeURIComponent(nimi)}`)
}

// Poimitaan ainesosat ja määrät (strIngredient1–15, strMeasure1–15)
export function ainesosat(drinkki) {
  const lista = []
  for (let i = 1; i <= 15; i++) {
    const aine = drinkki[`strIngredient${i}`]
    const maara = drinkki[`strMeasure${i}`]
    if (aine && aine.trim()) {
      lista.push({ aine: aine.trim(), maara: (maara || '').trim() })
    }
  }
  return lista
}

// Tallennetaan Firestoreen vain tarvittavat kentät
export function tiivista(drinkki) {
  return {
    idDrink: String(drinkki.idDrink),
    strDrink: drinkki.strDrink,
    strDrinkThumb: drinkki.strDrinkThumb,
    strCategory: drinkki.strCategory || '',
    strAlcoholic: drinkki.strAlcoholic || '',
    strGlass: drinkki.strGlass || '',
    strInstructions: drinkki.strInstructions || '',
    ainesosat: ainesosat(drinkki)
  }
}
