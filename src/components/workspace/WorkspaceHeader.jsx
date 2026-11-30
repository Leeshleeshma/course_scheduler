import ProfileAvatar from '../ProfileAvatar.jsx'

const PAGE_TITLES = {
  planning: 'Planning Workspace',
  schedule: 'Schedule Builder',
  print: 'Print Schedule',
  saved: 'Saved Drafts',
  conflicts: 'Conflict Review',
}

export default function WorkspaceHeader({
  view,
  user,
  semester,
  semesters,
  isBusy,
  isRefreshing,
  titleRef,
  onChangeSemester,
  onRefresh,
  onLogout,
}) {
  const firstName = user.name?.trim().split(/\s+/)[0] || 'there'

  return (
    <header>
      <div>
        <label className="eyebrow">ACADEMIC SCHEDULING</label>
        <h1 ref={titleRef} tabIndex={-1}>
          {PAGE_TITLES[view] || PAGE_TITLES.conflicts}
        </h1>
        <p className="welcome-message">
          Welcome, {firstName}! Plan offerings, generate drafts, and resolve constraints in one place.
        </p>
      </div>

      <div className="controls">
        <label>
          Semester
          <select
            aria-label="Active semester"
            value={semester}
            onChange={(event) => onChangeSemester(event.target.value)}
            disabled={isBusy || semesters.length === 0}
          >
            {semesters.length === 0 && semester && (
              <option value={semester}>{semester}</option>
            )}
            {semesters.map((item) => (
              <option key={item.id || item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          aria-label="Refresh planning workspace"
        >
          {isRefreshing ? 'Loading…' : '↻ Refresh'}
        </button>

        <details className="profile-menu">
          <summary aria-label="Open account menu">
            <ProfileAvatar user={user} />
          </summary>
          <div className="profile-menu-panel">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
            <button type="button" onClick={onLogout}>Sign out</button>
          </div>
        </details>
      </div>
    </header>
  )
}
