import { AppleIcon, DownloadIcon, LinuxIcon, MusicIcon, WindowsIcon } from '@/icons'
import { APP, REPO_URL, WINDOWS_DOWNLOAD_URL, type Os } from '@/config'

const PLATFORMS: {
  os: Os
  name: string
  detail: string
  icon: typeof WindowsIcon
  href?: string
}[] = [
  {
    os: 'windows',
    name: 'Windows',
    detail: 'Installer (x64, Windows 10/11)',
    icon: WindowsIcon,
    href: WINDOWS_DOWNLOAD_URL
  },
  { os: 'macos', name: 'macOS', detail: 'Apple Silicon & Intel', icon: AppleIcon },
  { os: 'linux', name: 'Linux', detail: 'AppImage, deb, rpm', icon: LinuxIcon }
]

export function DownloadsPage() {
  return (
    <section className="downloads-page">
      <a className="back-link" href="#/">
        <span aria-hidden>←</span> Back to home
      </a>

      <div className="page-head">
        <span className="badge">{APP.versionLabel}</span>
        <h1 className="page-title">Download {APP.name}</h1>
        <p className="page-lead">
          {APP.name} {APP.versionLabel} is available for Windows now. macOS and Linux packages are
          still on the way.
        </p>
      </div>

      <div className="platform-grid">
        {PLATFORMS.map((platform) => {
          const Icon = platform.icon
          return (
            <article className="platform-card" key={platform.os}>
              <div className="platform-card__icon">
                <Icon size={22} />
              </div>
              <h2 className="platform-card__name">{platform.name}</h2>
              <p className="platform-card__detail">{platform.detail}</p>
              {platform.href ? (
                <a className="btn btn--primary btn--full" href={platform.href} download>
                  <DownloadIcon size={17} />
                  Download installer
                </a>
              ) : (
                <button type="button" className="btn btn--ghost btn--full" disabled>
                  <DownloadIcon size={17} />
                  Coming soon
                </button>
              )}
            </article>
          )
        })}
      </div>

      <div className="downloads-note">
        <span className="downloads-note__icon">
          <MusicIcon size={19} />
        </span>
        <div>
          <strong>Windows r1.0 installer is ready.</strong>
          <p>
            Signed with the Tauri updater key and built for Windows 10/11 x64. macOS and Linux
            builds are next; follow the project on{' '}
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>{' '}
            for updates. {APP.name} is a local-first music player for music you already own, with
            no streaming, no accounts and no lock-in.
          </p>
        </div>
      </div>
    </section>
  )
}
