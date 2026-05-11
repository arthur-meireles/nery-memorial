import styles from './EventCard.module.css'

export interface DocLink { label: string; url: string }

interface EventCardProps {
  family: 'odette' | 'raquel'
  highlight?: boolean
  rowItem?: boolean
  rowItemLast?: boolean
  docs?: DocLink[]
  children: React.ReactNode
}

export default function EventCard({ family, highlight = false, rowItem = false, rowItemLast = false, docs, children }: EventCardProps) {
  const singleDoc = docs?.length === 1 ? docs[0] : null
  const multiDocs = docs && docs.length > 1 ? docs : null

  const className = [
    styles.card,
    !rowItem && (family === 'odette' ? styles.odette : styles.raquel),
    highlight ? styles.highlight : '',
    rowItem ? styles.rowItem : '',
    rowItem && rowItemLast ? styles.rowItemLast : '',
    singleDoc ? styles.cardLink : '',
  ].filter(Boolean).join(' ')

  const inner = (
    <>
      {children}
      {multiDocs && (
        <div className={styles.docLinks}>
          {multiDocs.map((d, i) => (
            <a key={i} href={d.url} target="_blank" rel="noopener noreferrer" className={styles.docLink} onClick={e => e.stopPropagation()}>
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 1h5l3 3v7H2V1z" /><path d="M7 1v3h3" />
              </svg>
              {d.label}
            </a>
          ))}
        </div>
      )}
    </>
  )

  if (singleDoc) {
    return (
      <a href={singleDoc.url} target="_blank" rel="noopener noreferrer" className={className}>
        {inner}
      </a>
    )
  }

  return <div className={className}>{inner}</div>
}
