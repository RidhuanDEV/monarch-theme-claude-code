import type { Register, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Shadow Monarch: midnight navy under a blue moon, a dim cyan light on both side edges,
// violet shadow aura. Dark only, matching the Antigravity theme of the same name.
const { theme, problems } = makeColors({
  label: 'Shadow Monarch',
  only: 'dark',
  roles: { accent: '#29d9ee', danger: '#ff5c7a', success: '#3ddc97', warning: '#f5b342', pro: '#9b6bff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#070b16',
        'surface-1': '#0c1222',
        'surface-2': '#111a2e',
        'surface-3': '#16203a',
        'text-primary': '#e8eeff',
        'text-secondary': '#bcc6e2',
        'text-muted': '#8f9bbd',
      },
    },
    git: { added: '#3ddc97', removed: '#ff5c7a', modified: '#29d9ee', merged: '#b08cff' },
  },
})

const SCENE_NAME = 'theme-monarch'

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: SCENE_NAME, glass: { blur: 0, tint: '#070b16', opacity: 0.72 } },
}

const card: ThemeMessageRule = { radius: 12, padding: 14, borderWidth: 1 }

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { color: '#e8eeff' },
    Heading: { color: '#9fefff', fontWeight: 'semibold' },
    UserMessage: { ...card, backgroundColor: '#161a3cf2', borderColor: '#5b3fc0' },
    AssistantMessage: { ...card, backgroundColor: '#0b1222f0', borderColor: '#1c3a52' },
    ToolUse: { color: '#bcc6e2', backgroundColor: '#0b1222e6', radius: 8, paddingX: 8 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      // A build that does not take message styles: keep the colors and the scene.
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== SCENE_NAME) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="A lone warrior under a blue moon; two ink dragons glide past and Beru patrols the prompt box" />
  })
}
