import type { Register, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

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

const SCENE_NAME = 'shadow-monarch'

// Night sky, blue moon, ridges and mist; two Kaisel ink dragons glide across the top band and
// Beru keeps watch on the right cliff in his violet shadow aura. Pure vector, slow motion only.
const SCENE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">\n<style>\n.edge{opacity:.75;animation:breathe 9s ease-in-out infinite alternate}\n.star{animation:twinkle 7s ease-in-out infinite alternate}\n.s2{animation-delay:-2.5s}.s3{animation-delay:-5s}\n.mist{animation:drift 48s ease-in-out infinite alternate}\n.mist2{animation-duration:62s;animation-delay:-20s}\n.kfly{animation:fly 90s linear infinite}\n.kfly2{animation-duration:120s;animation-delay:-55s}\n.kbob{animation:bob 7s ease-in-out infinite alternate}\n.wing{transform-origin:0 0;animation:flap 1.6s ease-in-out infinite}\n.aura{animation:aura 6s ease-in-out infinite alternate}\n.eye{animation:eye 4s ease-in-out infinite alternate}\n.wisp{opacity:0;animation:wisp 9s ease-out infinite}\n.w2{animation-delay:-3s}.w3{animation-delay:-6s}\n@keyframes breathe{from{opacity:.55}to{opacity:.85}}\n@keyframes twinkle{from{opacity:.35}to{opacity:.9}}\n@keyframes drift{from{transform:translateX(-60px)}to{transform:translateX(80px)}}\n@keyframes fly{from{transform:translateX(-760px)}to{transform:translateX(1560px)}}\n@keyframes bob{from{transform:translateY(-14px)}to{transform:translateY(16px)}}\n@keyframes flap{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.28)}}\n@keyframes aura{from{opacity:.55}to{opacity:.9}}\n@keyframes eye{from{opacity:.65}to{opacity:1}}\n@keyframes wisp{0%{opacity:0;transform:translateY(0)}25%{opacity:.5}100%{opacity:0;transform:translateY(-260px)}}\n</style>\n<defs>\n<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">\n<stop offset="0" stop-color="#04070f"/><stop offset=".45" stop-color="#0a1428"/><stop offset="1" stop-color="#05080f"/>\n</linearGradient>\n<radialGradient id="moonglow"><stop offset="0" stop-color="#bfe6ff" stop-opacity=".34"/><stop offset=".4" stop-color="#5a8cff" stop-opacity=".12"/><stop offset="1" stop-color="#3a5cff" stop-opacity="0"/></radialGradient>\n<radialGradient id="moon" cx=".42" cy=".38"><stop offset="0" stop-color="#f4f8ff"/><stop offset=".7" stop-color="#cfdcf5"/><stop offset="1" stop-color="#9fb2d8"/></radialGradient>\n<linearGradient id="edgeL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#29d9ee" stop-opacity=".16"/><stop offset=".5" stop-color="#29d9ee" stop-opacity=".05"/><stop offset="1" stop-color="#29d9ee" stop-opacity="0"/></linearGradient>\n<linearGradient id="edgeR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#29d9ee" stop-opacity=".16"/><stop offset=".5" stop-color="#29d9ee" stop-opacity=".05"/><stop offset="1" stop-color="#29d9ee" stop-opacity="0"/></linearGradient>\n<radialGradient id="mist"><stop offset="0" stop-color="#6a3fd0" stop-opacity=".22"/><stop offset="1" stop-color="#3a1a80" stop-opacity="0"/></radialGradient>\n<radialGradient id="aura"><stop offset="0" stop-color="#7b4cf0" stop-opacity=".55"/><stop offset=".5" stop-color="#4a1fa8" stop-opacity=".22"/><stop offset="1" stop-color="#2a0d66" stop-opacity="0"/></radialGradient>\n<radialGradient id="eyeglow"><stop offset="0" stop-color="#efe6ff"/><stop offset=".45" stop-color="#a98bff" stop-opacity=".8"/><stop offset="1" stop-color="#7b4cf0" stop-opacity="0"/></radialGradient>\n<linearGradient id="wingfill" x1="0" y1="0" x2="0" y2="-1"><stop offset="0" stop-color="#2a0c52"/><stop offset=".6" stop-color="#6a2fd6"/><stop offset="1" stop-color="#b48cff"/></linearGradient>\n<g id="dragon">\n<path d="M-62 4Q-100 16-128 6Q-150-4-146-20Q-138-8-122-4Q-96 2-62 0Z" fill="#05030b"/>\n<path d="M-146-20l-10-6 12 0z" fill="#8a55e0"/>\n<g class="wing"><path d="M4-2L-12-74L-22-54L-40-70L-46-46L-66-56L-60-30Q-40-12-8 2Z" fill="url(#wingfill)" stroke="#05030b" stroke-width="2.5" stroke-linejoin="round"/></g>\n<path d="M-64 4Q-34-8 0-2Q20 2 32-10Q40-18 52-16L64-14L54-9Q48-4 42 0Q26 14 0 12Q-32 14-64 4Z" fill="#05030b"/>\n<circle cx="50" cy="-13" r="1.8" fill="#d8c4ff"/>\n<path d="M-40 4Q-20 9 6 6" stroke="#8a55e0" stroke-width="1.6" fill="none" stroke-linecap="round"/>\n<g transform="scale(1 -1)"><g class="wing"><path d="M4-2L-12-74L-22-54L-40-70L-46-46L-66-56L-60-30Q-40-12-8 2Z" fill="#3a1880" stroke="#05030b" stroke-width="2.5" stroke-linejoin="round" opacity=".85"/></g></g>\n</g>\n</defs>\n<rect width="1600" height="1000" fill="url(#sky)"/>\n<!-- stars -->\n<g fill="#cfe2ff">\n<circle class="star" cx="140" cy="90" r="1.4"/><circle class="star s2" cx="300" cy="160" r="1.1"/><circle class="star s3" cx="460" cy="70" r="1.3"/>\n<circle class="star s2" cx="620" cy="140" r="1"/><circle class="star" cx="780" cy="60" r="1.2"/><circle class="star s3" cx="900" cy="170" r="1"/>\n<circle class="star s2" cx="1010" cy="90" r="1.4"/><circle class="star" cx="1420" cy="120" r="1.2"/><circle class="star s3" cx="1530" cy="60" r="1"/>\n<circle class="star" cx="210" cy="260" r=".9"/><circle class="star s2" cx="1480" cy="300" r=".9"/><circle class="star s3" cx="700" cy="250" r=".8"/>\n</g>\n<!-- moon -->\n<circle cx="1230" cy="230" r="300" fill="url(#moonglow)"/>\n<circle cx="1230" cy="230" r="64" fill="url(#moon)" opacity=".92"/>\n<circle cx="1210" cy="214" r="9" fill="#b7c6e4" opacity=".45"/><circle cx="1252" cy="250" r="6" fill="#b7c6e4" opacity=".4"/>\n<!-- far ridges -->\n<path d="M0 640L90 600L170 618L260 560L340 590L430 540L520 585L610 560L700 600L790 570L880 610L980 560L1070 595L1160 548L1250 585L1340 560L1430 600L1520 572L1600 600V1000H0Z" fill="#0b1527"/>\n<path d="M0 720L70 700L120 660L150 690L200 650L240 690L300 670L360 700L430 680L500 710L600 690L700 715L820 700L940 718L1060 700L1150 690L1200 655L1235 680L1270 640L1310 680L1360 660L1420 700L1500 690L1600 705V1000H0Z" fill="#070d1a"/>\n<!-- pagoda silhouette -->\n<path d="M180 690V640H170L196 624H186L212 606L238 624H228L254 640H244V690Z" fill="#050912"/>\n<!-- mist -->\n<g class="mist"><ellipse cx="420" cy="760" rx="520" ry="90" fill="url(#mist)"/></g>\n<g class="mist mist2"><ellipse cx="1150" cy="800" rx="560" ry="100" fill="url(#mist)"/></g>\n<!-- Kaisel in flight -->\n<g transform="translate(560 200)"><g class="kfly"><g class="kbob"><g transform="scale(.9)"><use href="#dragon"/></g></g></g></g>\n<g transform="translate(520 330)" opacity=".6"><g class="kfly kfly2"><g class="kbob"><g transform="scale(.55)"><use href="#dragon"/></g></g></g></g>\n<!-- Beru on watch, right cliff -->\n<path d="M1060 1000L1100 840Q1150 742 1236 716Q1310 704 1366 732Q1430 770 1490 850Q1540 880 1600 890V1000Z" fill="#04070e"/>\n<svg x="1205" y="560" width="148" height="156" viewBox="0 0 1114 1173" overflow="visible">\n<ellipse class="aura" cx="560" cy="640" rx="620" ry="700" fill="url(#aura)"/>\n<ellipse class="wisp" cx="380" cy="420" rx="90" ry="160" fill="#4a1fa8" opacity="0"/>\n<ellipse class="wisp w2" cx="560" cy="260" rx="80" ry="150" fill="#5a2cc0" opacity="0"/>\n<ellipse class="wisp w3" cx="300" cy="700" rx="90" ry="150" fill="#3a1690" opacity="0"/>\n<path d="M801,23 787,16 777,16 769,42 724,98 662,167 626,127 577,82 524,43 490,25 486,29 493,35 497,47 503,85 500,121 495,133 483,137 448,117 451,152 443,164 433,168 393,159 354,142 312,111 274,76 269,135 274,203 289,246 311,278 312,284 300,297 280,306 259,304 230,286 231,296 244,326 257,346 291,382 328,408 353,392 359,393 370,401 373,414 368,426 354,439 340,460 315,459 263,442 274,478 301,516 287,521 267,521 243,514 257,534 288,558 291,564 224,609 150,673 79,757 47,803 30,834 16,883 63,852 172,796 228,757 235,759 166,865 130,944 121,977 114,1027 115,1060 122,1088 258,987 298,940 304,928 313,922 319,927 313,964 314,1002 318,1017 375,946 379,943 383,946 381,955 388,976 384,987 379,992 374,992 374,995 383,1008 384,1052 358,1081 367,1096 367,1101 353,1116 342,1136 257,1142 252,1143 252,1147 343,1153 414,1155 425,1152 435,1155 487,1156 688,1151 689,1141 720,1141 679,1138 659,1119 636,1105 611,1105 600,1100 590,1084 595,1076 595,1069 577,1054 570,1041 571,1009 598,954 604,935 606,918 598,926 591,928 587,925 587,919 600,897 607,891 606,861 612,841 616,838 627,844 628,857 623,870 627,875 627,886 632,898 648,916 647,927 654,924 659,917 665,905 662,900 666,897 673,900 673,922 664,940 683,925 694,906 697,885 694,873 699,860 697,851 688,845 669,817 670,808 665,795 644,765 644,725 633,692 621,677 621,685 617,688 613,685 609,647 616,629 625,617 624,608 611,580 612,572 606,558 593,536 573,521 572,511 576,508 609,528 615,523 623,527 633,539 649,550 643,532 643,521 650,515 676,528 705,548 712,556 708,452 714,445 719,449 723,447 733,421 752,398 743,353 745,336 742,329 745,316 742,312 743,296 738,273 756,250 800,208 845,178 865,170 871,173 882,209 886,214 891,250 911,273 909,282 918,322 924,394 955,460 958,465 963,464 964,400 957,339 948,288 939,262 940,248 909,171 913,166 949,192 983,227 993,243 1003,249 1016,275 1015,280 1028,332 1047,353 1044,358 1048,363 1066,462 1079,480 1092,516 1096,517 1097,510 1094,447 1075,352 1071,347 1071,321 1049,283 1029,233 1019,218 1016,196 986,174 979,164 915,106 908,103 900,104 886,113 873,104ZM483,977 494,990 489,1004 495,1008 512,1032 516,1050 516,1066 510,1070 498,1071 513,1089 513,1094 507,1097 501,1106 497,1127 491,1134 472,1117 463,1113 453,1116 444,1107 455,1087 451,1084 444,1063 449,1025 464,994ZM841,129 850,141 846,147 756,205 726,220 724,230 716,238 709,234 685,201 694,181 725,141 755,112 788,89 817,106Z" fill="#060914" stroke="#5b3fc0" stroke-width="10" stroke-linejoin="round" stroke-opacity=".7"/>\n<ellipse class="eye" cx="655" cy="380" rx="70" ry="44" transform="rotate(32 655 380)" fill="url(#eyeglow)"/>\n</svg>\n<!-- dim cyan edge light -->\n<rect class="edge" width="260" height="1000" fill="url(#edgeL)"/>\n<rect class="edge" x="1340" width="260" height="1000" fill="url(#edgeR)"/>\n</svg>'

const BASE: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: SCENE_NAME, glass: { blur: 14, tint: '#070b16', opacity: 0.72 } },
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
    return <Svg source={SCENE} alt="Night under a blue moon: two ink dragons glide past and a shadow soldier keeps watch" />
  })
}
