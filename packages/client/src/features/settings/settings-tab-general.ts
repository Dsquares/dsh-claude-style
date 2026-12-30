import * as React from 'react'
import { INTERFACE_FONT_SIZE_DEFAULT, INTERFACE_FONT_SIZE_MAX, INTERFACE_FONT_SIZE_MIN, PAGE_ZOOM_DEFAULT, PAGE_ZOOM_MAX, PAGE_ZOOM_MIN, USERNAME_MAX } from '../../constants'
import { interfaceFontSizePercent } from '../../shared/interface-font-size'
import { pageZoomPercent } from '../../shared/page-zoom'
import { PercentControl } from './settings-percent-control'
import type { SettingsTab, SettingsView } from './settings-controls'
import { copy } from './copy'

/**
 * The settings page's General tab: the theme style, the username and the
 * page's own scale; the rendering engine is the sodium feature's own row,
 * placed here by its manifest (D76).
 *
 * Each tab is a `{ id, label, rows(view) }` record: `rows` runs on every
 * render of the page (packages/client/src/features/settings/settings.ts) with the page's
 * view — the preferences, the write path, the controls and the username
 * field's state.
 */
export function createSettingsGeneralTab(): SettingsTab {
  function rows(view: SettingsView) {
    const prefs = view.prefs
    const write = view.write
    const controls = view.controls
    const username = view.username
    return [
      {
        rank: 20,
        node: controls.row(
          'username',
          copy('usernameTitle'),
          copy('usernameDesc'),
          React.createElement('input', {
            type: 'text',
            className: 'dsh-claude-settings-input',
            value: username.value,
            maxLength: USERNAME_MAX,
            placeholder: copy('usernamePlaceholder'),
            spellCheck: false,
            autoComplete: 'off',
            onChange: username.onChange,
            onCompositionStart: username.onCompositionStart,
            onCompositionEnd: username.onCompositionEnd,
            onBlur: username.onBlur,
            onKeyDown: username.onKeyDown,
          }),
        ),
      },
      {
        rank: 30,
        node: controls.row(
          'pageZoom',
          copy('pageZoomTitle'),
          null,
          React.createElement(PercentControl, {
            percent: pageZoomPercent(prefs.pageZoom),
            min: PAGE_ZOOM_MIN,
            max: PAGE_ZOOM_MAX,
            defaultPercent: Number(PAGE_ZOOM_DEFAULT),
            fieldLabel: copy('pageZoomPercentLabel'),
            trackLabel: copy('pageZoomTrackLabel'),
            resetLabel: copy('pageZoomReset'),
            onPick: percent => { write({ pageZoom: String(percent) }) },
            onReset: () => { write({ pageZoom: PAGE_ZOOM_DEFAULT }) },
          }),
          { experimental: true },
        ),
      },
      {
        rank: 35,
        node: controls.row(
          'interfaceFontSize',
          copy('interfaceFontSizeTitle'),
          copy('interfaceFontSizeDesc'),
          React.createElement(PercentControl, {
            percent: interfaceFontSizePercent(prefs.interfaceFontSize),
            min: INTERFACE_FONT_SIZE_MIN,
            max: INTERFACE_FONT_SIZE_MAX,
            defaultPercent: Number(INTERFACE_FONT_SIZE_DEFAULT),
            fieldLabel: copy('interfaceFontSizePercentLabel'),
            trackLabel: copy('interfaceFontSizeTrackLabel'),
            resetLabel: copy('interfaceFontSizeReset'),
            onPick: percent => { write({ interfaceFontSize: String(percent) }) },
            onReset: () => { write({ interfaceFontSize: INTERFACE_FONT_SIZE_DEFAULT }) },
          }),
        ),
      },
    ]
  }
  return {
    id: 'general',
    label: () => copy('tabGeneral'),
    groups: () => [
      { id: 'general', label: () => copy('groupGeneral'), rows },
      { id: 'billing', label: () => copy('groupBilling') },
    ],
  }
}
