export default async function GetYear() {
  'use cache'
  const year = new Date().getFullYear()
  return <span> {year}</span>
}


