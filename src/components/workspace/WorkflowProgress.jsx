const WORKFLOW_STEPS = [
  { key: 'planning', title: 'Plan inputs', description: 'Review courses and constraints' },
  { key: 'schedule', title: 'Build schedule', description: 'Generate and edit assignments' },
  { key: 'conflicts', title: 'Review conflicts', description: 'Validate required rules' },
  { key: 'saved', title: 'Save draft', description: 'Keep a schedule version' },
]

export default function WorkflowProgress({ activeStep, completedSteps, onSelect }) {
  return (
    <nav className="workflow-progress" aria-label="Schedule workflow">
      {WORKFLOW_STEPS.map((step, index) => {
        const isComplete = completedSteps.includes(step.key)
        const isActive = activeStep === step.key

        return (
          <button
            key={step.key}
            className={`workflow-step${isActive ? ' active' : ''}${isComplete ? ' complete' : ''}`}
            onClick={() => onSelect(step.key)}
            aria-current={isActive ? 'step' : undefined}
          >
            <span className="workflow-marker" aria-hidden="true">
              {isComplete ? '✓' : index + 1}
            </span>
            <span className="workflow-copy">
              <strong>{step.title}</strong>
              <small>{step.description}</small>
            </span>
          </button>
        )
      })}
    </nav>
  )
}
