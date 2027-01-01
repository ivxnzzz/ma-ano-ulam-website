const paths = {
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  shuffle: 'M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-7q1.5-2 3-2h3m-3-3 3 3-3 3',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5',
  chef: 'M6 14a5 5 0 1 1 1.7-9.8 5 5 0 0 1 8.6 0A5 5 0 1 1 18 14v7H6Zm0 3.5h12',
  basket: 'M2 10h20l-3 10H5ZM6 10l4-7m8 7-4-7M9 14v2m6-2v2',
  steps: 'M9 5h12M9 12h12M9 19h12M2 5l1 1 2-2m-3 8 1 1 2-2m-3 8 1 1 2-2',
  time: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM12 6v6l4 2',
  servings: 'M2 3v5a3 3 0 0 0 6 0V3M5 3v18m14 0V3q-6 2-6 11h6',
}

export default function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
