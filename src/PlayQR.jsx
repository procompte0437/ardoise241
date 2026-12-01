// QR code vers la fiche Google Play d'Ardoise241 : on le scanne avec l'appareil
// photo d'un autre téléphone pour installer l'application. Dessiné sur place,
// donc il s'affiche aussi sans internet.
import { useMemo } from 'react'
import QRCode from 'qrcode'
import { Sheet } from './App.jsx'

export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.ardoise241.app'

export function PlayQR({ size = 220 }) {
  const { path, n } = useMemo(() => {
    const qr = QRCode.create(PLAY_URL, { errorCorrectionLevel: 'M' })
    const count = qr.modules.size
    let d = ''
    for (let y = 0; y < count; y++) {
      for (let x = 0; x < count; x++) {
        if (qr.modules.get(x, y)) d += 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1z'
      }
    }
    return { path: d, n: count + 8 }
  }, [])
  return (
    <svg className="playqr" width={size} height={size} viewBox={'0 0 ' + n + ' ' + n} role="img" aria-label="QR code Google Play d'Ardoise241" shapeRendering="crispEdges">
      <rect width={n} height={n} fill="#fff" />
      <path d={path} fill="#000" />
    </svg>
  )
}

export function PlayQRSheet({ onClose }) {
  return (
    <Sheet dialog onClose={onClose}>
      <h3>Installer Ardoise241</h3>
      <p>Scannez ce code avec l'appareil photo d'un téléphone Android pour télécharger l'application sur Google Play.</p>
      <PlayQR />
      <div className="btns">
        <button className="btn out" type="button" onClick={onClose}>Fermer</button>
        <a className="btn dark" href={PLAY_URL} target="_blank" rel="noopener noreferrer">Ouvrir Google Play</a>
      </div>
    </Sheet>
  )
}
