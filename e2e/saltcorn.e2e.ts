import { test, expect } from 'acdev/test'

test('full saltcorn workflow: core features, 4 new features, 6 actions, and steadiness', async ({ app, acde }) => {
  // 1. Core Feature 1: Create the admin on first start
  await expect(app!.getByRole('heading', { name: 'Create first user' })).toBeVisible({ timeout: 50000 })
  await app!.getByLabel('E-mail').fill('admin@example.com')
  await app!.getByLabel('Password').fill('Admin1234!')
  await app!.getByRole('button', { name: 'Create user' }).click()
  await expect(app!.getByRole('heading', { name: 'Tables' })).toBeVisible({ timeout: 15000 })
  await expect(app!.getByRole('link', { name: 'Workspace Tools' })).toBeVisible()

  // 2. Core Feature 2: Create a table with some fields via UI
  await app!.getByRole('link', { name: 'Create table' }).click()
  await expect(app!.getByRole('heading', { name: 'New table' })).toBeVisible({ timeout: 10000 })
  await app!.getByLabel('Table name').fill('items')
  await app!.getByRole('button', { name: 'Create' }).click()
  await expect(app!.getByRole('link', { name: 'Add field' })).toBeVisible({ timeout: 10000 })

  async function finishFieldWizard() {
    for (let step = 0; step < 8; step++) {
      if (await app!.getByRole('link', { name: 'Add field' }).isVisible().catch(() => false)) {
        return
      }
      const saveBtn = app!.getByRole('button', { name: 'Save' })
      if (await saveBtn.isVisible().catch(() => false)) {
        await saveBtn.click()
        await expect(app!.getByRole('link', { name: 'Add field' })).toBeVisible({ timeout: 10000 })
        return
      }
      const nextBtn = app!.getByRole('button', { name: 'Next »' })
      if (await nextBtn.isVisible().catch(() => false)) {
        await nextBtn.click()
        await Bun.sleep(350)
        continue
      }
      await Bun.sleep(250)
    }
    throw new Error('Field wizard did not return to table page')
  }

  // Add first field: title (String)
  await app!.getByRole('link', { name: 'Add field' }).click()
  await expect(app!.getByLabel('Label')).toBeVisible({ timeout: 10000 })
  await app!.getByLabel('Label').fill('title')
  await finishFieldWizard()
  await expect(app!.getByText('title')).toBeVisible({ timeout: 10000 })

  // Add second field: done (Bool)
  await app!.getByRole('link', { name: 'Add field' }).click()
  await expect(app!.getByLabel('Label')).toBeVisible({ timeout: 10000 })
  await app!.getByLabel('Label').fill('done')
  await app!.getByLabel('Type').selectOption('Bool')
  await finishFieldWizard()
  await expect(app!.getByText('done')).toBeVisible({ timeout: 10000 })

  async function finishViewWizard() {
    for (let step = 0; step < 8; step++) {
      if (await app!.getByRole('link', { name: 'Create view' }).isVisible().catch(() => false)) {
        return
      }
      const finishBtn = app!.getByRole('button', { name: 'Finish »' })
      if (await finishBtn.isVisible().catch(() => false)) {
        await finishBtn.click()
        await expect(app!.getByRole('link', { name: 'Create view' })).toBeVisible({ timeout: 15000 })
        return
      }
      const nextBtn = app!.getByRole('button', { name: 'Next »' })
      if (await nextBtn.isVisible().catch(() => false)) {
        await nextBtn.click()
        await Bun.sleep(350)
        continue
      }
      await Bun.sleep(250)
    }
    throw new Error('View wizard did not return to Views list')
  }

  // 3. Core Feature 3: Create a List view and an Edit view via UI
  await app!.getByRole('link', { name: 'Views' }).first().click()
  await expect(app!.getByRole('link', { name: 'Create view' })).toBeVisible({ timeout: 10000 })
  await app!.getByRole('link', { name: 'Create view' }).click()
  await expect(app!.getByLabel('View name')).toBeVisible({ timeout: 10000 })
  await app!.getByLabel('View name').fill('items_list')
  await app!.getByLabel('View pattern').selectOption('List')
  await app!.getByLabel('Table').selectOption('items')
  await app!.getByRole('button', { name: 'Configure »' }).click()
  await expect(app!.getByRole('button', { name: 'Next »' })).toBeVisible({ timeout: 15000 })
  await finishViewWizard()
  await expect(app!.getByText('items_list')).toBeVisible({ timeout: 10000 })

  // Create Edit view
  await app!.getByRole('link', { name: 'Create view' }).click()
  await expect(app!.getByLabel('View name')).toBeVisible({ timeout: 10000 })
  await app!.getByLabel('View name').fill('items_edit')
  await app!.getByLabel('View pattern').selectOption('Edit')
  await app!.getByLabel('Table').selectOption('items')
  await app!.getByRole('button', { name: 'Configure »' }).click()
  await expect(app!.getByRole('button', { name: 'Next »' })).toBeVisible({ timeout: 15000 })
  await finishViewWizard()
  await expect(app!.getByText('items_edit')).toBeVisible({ timeout: 10000 })

  // Verify Pages UI opens Page Builder cleanly and places both Edit & List views via Quick Add View
  await app!.getByRole('link', { name: 'Pages' }).first().click()
  await expect(app!.getByRole('link', { name: 'Create page', exact: true })).toBeVisible({ timeout: 10000 })
  await app!.getByRole('link', { name: 'Create page', exact: true }).click()
  await expect(app!.getByLabel('Name')).toBeVisible({ timeout: 10000 })
  await app!.getByLabel('Name').fill('items_page')
  await app!.getByLabel('Title').fill('Items Page')
  await app!.getByLabel('Description').fill('Manual page')
  await app!.getByRole('button', { name: 'Save' }).click()
  await expect(app!.locator('#saltcorn-builder')).toBeVisible({ timeout: 15000 })
  await expect(app!.getByLabel('Select view to add')).toBeVisible({ timeout: 10000 })

  await app!.getByLabel('Select view to add').selectOption('items_edit')
  await app!.getByRole('button', { name: 'Add View to Page' }).click()
  await expect(app!.locator('#saltcorn-builder')).toBeVisible({ timeout: 15000 })

  await app!.getByLabel('Select view to add').selectOption('items_list')
  await app!.getByRole('button', { name: 'Add View to Page' }).click()
  await expect(app!.locator('#saltcorn-builder')).toBeVisible({ timeout: 15000 })

  await app!.getByRole('link', { name: 'Open Page' }).click()
  await expect(app!.getByLabel('Title')).toBeVisible({ timeout: 10000 })
  await app!.getByLabel('Title').fill('Manual Page Item')
  await app!.getByRole('button', { name: 'Save' }).click()
  await expect(app!.getByText('Manual Page Item')).toBeVisible({ timeout: 10000 })

  // 4. Test all 4 New Features on /acde-tools + Core Feature 4 (Page with both List & Edit views, enter and see data)
  await app!.getByRole('link', { name: 'Workspace Tools' }).click()
  await expect(app!.getByRole('heading', { name: 'Workspace Tools' })).toBeVisible({ timeout: 10000 })

  // New Feature 1: Schema & Row Health Dashboard
  await expect(app!.locator('#acde-tables-tbody')).toContainText('items')
  await expect(app!.locator('#acde-stat-views')).toContainText('2')

  // New Feature 4A: One-Click CRUD App Scaffold (creates table + List view + Edit view + Page)
  await app!.getByLabel('Table / App Name').fill('tasks')
  await app!.getByRole('button', { name: 'Create App' }).click()
  await expect(app!.locator('#acde-scaffold-status')).toContainText('Open tasks_app', { timeout: 10000 })

  // Core Feature 4: Open the page with both Edit and List views, enter data, and see data
  await app!.getByRole('link', { name: 'Open tasks_app' }).click()
  await expect(app!.getByRole('heading', { name: 'Tasks' })).toBeVisible({ timeout: 10000 })
  await app!.getByLabel('Title').fill('Verify Dopame OS')
  await app!.getByLabel('Notes').fill('Running on PGlite WASM')
  await app!.getByRole('button', { name: 'Save' }).click()
  await expect(app!.getByText('Verify Dopame OS')).toBeVisible({ timeout: 10000 })
  await expect(app!.getByText('Running on PGlite WASM')).toBeVisible({ timeout: 10000 })

  // Second submission + steadiness check + in-page scConfirm Delete test
  await app!.getByLabel('Title').fill('Second Task')
  await app!.getByLabel('Notes').fill('Zero crashes')
  await app!.getByRole('button', { name: 'Save' }).click()
  await expect(app!.getByText('Second Task')).toBeVisible({ timeout: 10000 })

  // Test in-page scConfirm dialog when deleting a row (zero raw confirm())
  await app!.getByRole('link', { name: 'Delete' }).last().click()
  await expect(app!.getByRole('dialog')).toBeVisible({ timeout: 5000 })
  await app!.getByRole('button', { name: 'Confirm' }).click()
  await expect(app!.getByText('Second Task')).not.toBeVisible({ timeout: 10000 })
  await expect(app!.getByText('Verify Dopame OS')).toBeVisible()

  // Go back to Workspace Tools to test Export, Bulk Import, Live Search, and Table Duplicator
  await app!.getByRole('link', { name: 'Workspace Tools' }).click()
  await expect(app!.getByRole('heading', { name: 'Workspace Tools' })).toBeVisible({ timeout: 10000 })

  // New Feature 2: One-Click CSV / JSON Table Export
  await app!.getByLabel('Table', { exact: true }).selectOption('tasks')
  await app!.getByRole('button', { name: 'Preview Export' }).click()
  await expect(app!.locator('#acde-export-preview')).toContainText('Verify Dopame OS', { timeout: 10000 })

  // New Feature 3: Bulk JSON Row Import & Live Search
  await app!.getByLabel('Target Table').selectOption('tasks')
  await app!.getByLabel('JSON Array of Rows').fill('[{"title":"Imported Row","notes":"Bulk JSON","done":true}]')
  await app!.getByRole('button', { name: 'Import Rows' }).click()
  await expect(app!.locator('#acde-import-status')).toContainText('Imported 1 row(s)', { timeout: 10000 })

  await app!.getByLabel('Search Table').selectOption('tasks')
  await app!.getByLabel('Search Query').fill('Imported Row')
  await app!.getByRole('button', { name: 'Search' }).click()
  await expect(app!.locator('#acde-search-results')).toContainText('Imported Row', { timeout: 10000 })

  // New Feature 4B: Table Schema Duplicator
  await app!.getByLabel('Source Table').selectOption('tasks')
  await app!.getByLabel('New Table Name').fill('tasks_archive')
  await app!.getByLabel('Copy existing rows too').check()
  await app!.getByRole('button', { name: 'Duplicate' }).click()
  await expect(app!.locator('#acde-dup-status')).toContainText('Duplicated tasks -> tasks_archive', { timeout: 10000 })

  // 5. Bonus +15: Test all 6 acde:actions
  const listTablesRes = await acde.action('saltcorn', 'list_tables', {})
  expect(listTablesRes).toMatchObject({ ok: true })
  expect(JSON.stringify((listTablesRes as any).output)).toContain('tasks_archive')

  const createTblRes = await acde.action('saltcorn', 'create_table', {
    name: 'ai_notes',
    fields: [
      { name: 'body', type: 'String', label: 'Body' },
      { name: 'priority', type: 'Integer', label: 'Priority' },
    ],
  })
  expect(createTblRes).toMatchObject({ ok: true, output: { name: 'ai_notes' } })

  const insertRowRes = await acde.action('saltcorn', 'insert_row', {
    table: 'ai_notes',
    row: { body: 'Created by Manager AI', priority: 1 },
  })
  expect(insertRowRes).toMatchObject({ ok: true, output: { table: 'ai_notes', insertedCount: 1 } })

  const listRowsRes = await acde.action('saltcorn', 'list_rows', {
    table: 'ai_notes',
    q: 'Manager AI',
  })
  expect(listRowsRes).toMatchObject({ ok: true, output: { totalMatched: 1 } })

  const listVpRes = await acde.action('saltcorn', 'list_views_and_pages', {})
  expect(listVpRes).toMatchObject({ ok: true })
  expect(JSON.stringify((listVpRes as any).output)).toContain('tasks_app')

  const exportCsvRes = await acde.action('saltcorn', 'export_table_csv', { table: 'ai_notes' })
  expect(exportCsvRes).toMatchObject({ ok: true, output: { table: 'ai_notes', format: 'csv' } })
  expect((exportCsvRes as any).output.csv).toContain('Created by Manager AI')

  // 6. Steadiness: run a second scaffold + insert + export pass to ensure zero crashes or freezes
  await app!.getByLabel('Table / App Name').fill('projects')
  await app!.getByRole('button', { name: 'Create App' }).click()
  await expect(app!.locator('#acde-scaffold-status')).toContainText('Open projects_app', { timeout: 10000 })
  await app!.getByRole('link', { name: 'Open projects_app' }).click()
  await expect(app!.getByRole('heading', { name: 'Projects' })).toBeVisible({ timeout: 10000 })
  await app!.getByLabel('Title').fill('Second Pass Project')
  await app!.getByRole('button', { name: 'Save' }).click()
  await expect(app!.getByText('Second Pass Project')).toBeVisible({ timeout: 10000 })
})
