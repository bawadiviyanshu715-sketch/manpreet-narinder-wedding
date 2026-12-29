import { weddingData } from '../data/wedding';
import { StationeryDivider } from './Ornament';

export function SiteFooter() {
  const { meta, footer } = weddingData;

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <StationeryDivider className="site-footer__divider" />
        <p className="site-footer__closing">{footer.closingLine}</p>
        <p className="site-footer__colophon">
          {meta.brideName} &amp; {meta.groomName} · {meta.datesSummary}
        </p>
      </div>
    </footer>
  );
}
