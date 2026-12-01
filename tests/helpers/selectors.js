export const selectors = {
  workspaceNavigation: { role: 'navigation', name: 'Workspace sections' },
  semesterSelect: { label: 'Active semester' },
  offeringSearch: { label: 'Search course offerings by code or title' },
  draftName: { label: 'Draft name' },
  importFilePicker: { label: 'CSV files or Excel workbook (.xlsx)' },
}

export async function navigateTo(page, label) {
  await page.getByRole('navigation', { name: selectors.workspaceNavigation.name })
    .getByRole('button', { name: label })
    .click()
}

export async function selectSemester(page, semester) {
  await page.getByLabel(selectors.semesterSelect.label).selectOption(semester)
  await page.getByText('API connected').waitFor()
}
