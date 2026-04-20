export default function Header({ name, year }) {
  return (
    <header className="header">
      <h1>{name}&apos;s Kitchen</h1>
      <p>Copyright {year}</p>
    </header>
  )
}

