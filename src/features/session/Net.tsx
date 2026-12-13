import { formatNet } from '../../app/format'
import styles from './Net.module.css'

export function Net({ net }: { net: number }) {
  return <span className={net < 0 ? styles.negative : styles.net}>{formatNet(net)}</span>
}
