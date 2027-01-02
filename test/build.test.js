'use strict'

const { test, before } = require('node:test')
const assert = require('node:assert')
const { execFileSync } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
let css

before(() => {
  fs.rmSync(path.join(root, 'dist'), { recursive: true, force: true })
  execFileSync('npx', ['gulp', 'css'], { cwd: root })
  css = fs.readFileSync(path.join(root, 'dist/style.css'), 'utf8')
})

test('utilities used by the demo pages are generated', () => {
  for (const selector of ['.text-3xl', '.font-bold', '.underline', '.rounded-full', '.text-red-500']) {
    assert.ok(css.includes(selector), `missing ${selector}`)
  }
})

test('the typography plugin generates prose styles', () => {
  assert.ok(css.includes('.prose'))
  assert.ok(css.includes('prose-xl'))
})

test('the forms plugin styles checkboxes', () => {
  assert.match(css, /\[type=['"]checkbox['"]\]/)
})
