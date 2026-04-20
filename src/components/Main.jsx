import chef from '../assets/hero.png'

export default function Main({ dishes, openStatus, onStatus }) {
  return (
    <main className="main">
      <button className="button" onClick={() => onStatus()}>
        I want to be {openStatus ? 'closed' : 'open'}
      </button>

      <h2>
        Welcome to this beautiful restaurant!
        <span className="status"> {openStatus ? 'Open' : 'Closed'}</span>
      </h2>

      <img
        src={chef}
        height={200}
        alt="A photo of a smiling chef owner"
        className="chef"
      />

      <ul className="dishes">
        {dishes.map((dish) => (
          <li key={dish.id}>{dish.title}</li>
        ))}
      </ul>
    </main>
  )
}

