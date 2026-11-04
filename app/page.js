const names = [
  "Gabriel",
  "Neuracir",
  "Robson",
  "Luciana",
  "João Victor",
  "Luis Felipe",
  "Maria Luisa",
  "Toddy",
];

export default function Home() {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
