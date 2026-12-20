import { ainesosat } from './api.js'

function DrinkCard({ drinkki, onTallenna, onPoista, onSuosikki }) {
  const aineet = drinkki.ainesosat ?? ainesosat(drinkki)
  const alkoholiton = drinkki.strAlcoholic === 'Non alcoholic'

  return (
    <article className="kortti">
      <img
        src={`${drinkki.strDrinkThumb}/medium`}
        alt={`Drinkki ${drinkki.strDrink}`}
        className="kortti-kuva"
        width="400"
        height="400"
        loading="lazy"
      />

      <div className="kortti-sisalto">
        <h3>{drinkki.strDrink}</h3>

        <ul className="tagit" aria-label="Drinkin tiedot">
          {drinkki.strCategory && <li>{drinkki.strCategory}</li>}
          {drinkki.strGlass && <li>{drinkki.strGlass}</li>}
          <li className={alkoholiton ? 'tagi-alkoholiton' : ''}>
            {alkoholiton ? 'Alkoholiton' : 'Sisältää alkoholia'}
          </li>
        </ul>

        <h4>Ainesosat</h4>
        <ul className="ainesosat">
          {aineet.map((a, i) => (
            <li key={i}>
              <span>{a.aine}</span>
              {a.maara && <span className="maara">{a.maara}</span>}
            </li>
          ))}
        </ul>

        <h4>Valmistus</h4>
        <p className="ohje">{drinkki.strInstructions}</p>

        {onTallenna && (
          <button
            className="nappi"
            onClick={() => onTallenna(drinkki)}
            disabled={onSuosikki}
          >
            {onSuosikki ? 'Tallennettu suosikkeihin ✓' : 'Tallenna suosikkeihin'}
          </button>
        )}

        {onPoista && (
          <button
            className="nappi nappi-toissijainen"
            onClick={() => onPoista(drinkki.idDrink)}
          >
            Poista suosikeista
          </button>
        )}
      </div>
    </article>
  )
}

export default DrinkCard
