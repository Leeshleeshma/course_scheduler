export default function WorkspaceFooter({ semester }) {
  return (
    <footer>
      <div className="footer-brand-lockup" aria-label="University at Albany and ScheduleSpark">
        <a
          className="footer-ualbany"
          href="https://www.albany.edu/"
          target="_blank"
          rel="noreferrer"
          aria-label="University at Albany website"
        >
          <img
            src="https://www.albany.edu/sites/default/files/UAlbany_Minerva_Informal_Left_PurpleBlack.png"
            alt="University at Albany"
          />
        </a>
        <span className="footer-brand-divider" aria-hidden="true" />
        <img
          className="footer-schedulespark"
          src="/schedulespark-footer.svg"
          alt="ScheduleSpark"
        />
      </div>

      <div className="footer-copy">
        <strong>Academic scheduling workspace</strong>
        <span>{semester} · Plan courses, review conflicts, and manage schedule drafts.</span>
      </div>
    </footer>
  )
}
