import { useMemo } from 'react'
import { OS_LABEL, WINDOWS_DOWNLOAD_URL, detectOs } from '@/config'
import { AppleIcon, DownloadIcon, LinuxIcon, WindowsIcon } from '@/icons'
import meshGradient from '@/assets/mesh-gradient.webp'

export function Hero() {
  const os = useMemo(detectOs, [])
  const osLabel = OS_LABEL[os]
  const windows = os === 'windows'

  return (
    <header className="hero">
      <div
        className="hero__mesh"
        style={{ backgroundImage: `url(${meshGradient})` }}
        aria-hidden
      />
      <div className="hero__copy">
        <h1 className="hero__title">Lagu Music Player</h1>

        <p className="hero__lead">
          Lagu is a local-first desktop player for the music you already own. A real queue keeps
          you in control, and everything stays on your machine.
        </p>

        <div className="hero__actions">
          <a
            className="btn btn--primary btn--lg"
            href={windows ? WINDOWS_DOWNLOAD_URL : '#/download'}
            download={windows || undefined}
          >
            <DownloadIcon size={19} />
            <span className="btn__stack">
              <span>Download for {osLabel}</span>
              <small>{windows ? 'Installer (x64)' : 'Coming soon'}</small>
            </span>
          </a>
        </div>

        <div className="hero__platforms">
          <a className="platform-pill" href="#/download">
            <WindowsIcon size={16} /> Windows
          </a>
          <a className="platform-pill" href="#/download">
            <AppleIcon size={16} /> macOS
          </a>
          <a className="platform-pill" href="#/download">
            <LinuxIcon size={16} /> Linux
          </a>
        </div>
      </div>
    </header>
  )
}
