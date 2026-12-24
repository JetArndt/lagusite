import { APP, REPO_URL, WINDOWS_DOWNLOAD_URL } from '@/config'
import { DownloadIcon } from '@/icons'

/** Closing call-to-action on the home page. */
export function DownloadCta() {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="cta-panel">
        <h2 className="cta-panel__title" id="cta-title">
          Lagu {APP.versionLabel} is ready for Windows.
        </h2>
        <p className="cta-panel__text">
          Download the signed Windows installer now. macOS and Linux packages are still on the
          way; follow the repository to hear when they land.
        </p>
        <div className="cta-panel__actions">
          <a className="btn btn--primary btn--lg" href={WINDOWS_DOWNLOAD_URL} download>
            <DownloadIcon size={19} />
            <span className="btn__stack">
              <span>Download {APP.name}</span>
              <small>Windows 10/11 · x64</small>
            </span>
          </a>
          <a className="btn btn--ghost btn--lg" href={REPO_URL} target="_blank" rel="noreferrer">
            Follow on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
