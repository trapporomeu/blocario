/* ============================================================
   VERSION LIST, made by scripts/gerar-versoes.mjs. Don't edit by hand.
   FeatherLauncher's list (scripts/fonte/feather-clients.js) with its games hosted here in clients/,
   plus our own games (games/, "npm run lista"). Fields are FeatherLauncher's (see that file);
   our builds also have gid (our game id: cloud backups and play stats) and nuvem (which browser databases hold the worlds).
   ============================================================ */
window.GROUPS = [{"id":"vanilla","title":"Vanilla clients","blurb":"Every vanilla client from eaglercraft.com."},{"id":"modded","title":"Modded clients","blurb":"PvP and modded Eaglercraft clients made by the community."}];
window.EDITIONS = [
 {
  "id": "all",
  "name": "All"
 },
 {
  "id": "java",
  "name": "Java"
 },
 {
  "id": "bedrock",
  "name": "Bedrock"
 },
 {
  "id": "modded",
  "name": "Modded",
  "byVersion": true
 },
 {
  "id": "hylex",
  "name": "Hylex",
  "byVersion": true,
  "intro": "Clients built with Minecraft mods ported to Eaglercraft, by the Hylex team. More are on the way.",
  "credit": "Hylex Clients",
  "site": "https://st4rf1re.space/"
 },
 {
  "id": "ported",
  "name": "Ported Clients",
  "heading": "Ported Minecraft clients",
  "intro": "Minecraft clients ported to run in your browser. Each one is made by its own team and hosted here with their permission."
 },
 {
  "id": "official",
  "name": "Official Modpacks",
  "heading": "Eaglercraft Official Modpacks",
  "intro": "The official Eagler Modpacks for Minecraft 1.6.4 with Forge, by lax1dude. Each pack comes in WASM (faster) and JS (works in more browsers). Switch between them on the info card.",
  "credit": "lax1dude",
  "site": "https://eaglercraft.com/"
 },
 {
  "id": "wispcraft",
  "name": "Wispcraft",
  "heading": "Wispcraft builds",
  "intro": "These builds connect to regular Java Edition servers through a proxy. Signing in with a Microsoft account happens inside the game."
 },
 {
  "id": "special",
  "name": "Special",
  "heading": "Something different",
  "intro": "Games in the blocky style that aren't a regular Minecraft version."
 }
];
window.L_isoHref = function (b) {
  let u = b.local;
  if (b.net && !/\.vercel\.app$/.test(location.hostname))
    u += "?proxy=" + encodeURIComponent(b.net) + "&music=" + encodeURIComponent(b.net + "cronus-music.zip");
  return u;
};
window.VERSIONS = [
 {
  "id": "26.4",
  "image": "images/26-4.webp?v=2",
  "pop": 3,
  "title": "26.4",
  "name": "Eaglercraft 26.4",
  "group": "vanilla",
  "tag": "Newest",
  "desc": "The newest Eaglercraft update, with the latest blocks, mobs and features, right in your browser. WASM only, so use a recent Chrome, Edge or Firefox.",
  "scene": {
   "sky": "#e85b8a",
   "sky2": "#3a1e5a",
   "grass": "#6aa83a",
   "dirt": "#7a4a2c",
   "stone": "#6e6478",
   "leaf": "#3f7a2a",
   "sun": "#ffd0a0",
   "seed": 11
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/26.4-wasm/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/26.4/",
    "dl": "",
    "gid": "26-4",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_worlds$"
    }
   }
  ]
 },
 {
  "id": "26.3",
  "image": "images/26-3.webp",
  "pop": 3,
  "title": "26.3",
  "name": "Eaglercraft 26.3",
  "group": "vanilla",
  "tag": "New",
  "desc": "The previous big update on eaglercraft.com, with the newest blocks, mobs and features, right in your browser.",
  "scene": {
   "sky": "#e8743b",
   "sky2": "#5a1e1e",
   "grass": "#7a9a3a",
   "dirt": "#7a3d24",
   "stone": "#6e5a58",
   "leaf": "#4a6b22",
   "sun": "#ffcf6b",
   "seed": 9
  },
  "builds": [
   {
    "label": "WASM",
    "play": "https://eaglercraft.com/play?version=26.3",
    "local": "clients/26.3/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/26.3/",
    "dl": "",
    "gid": "26-3",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_worlds$"
    }
   }
  ]
 },
 {
  "id": "26.2",
  "image": "images/26-2.webp",
  "pop": 2,
  "title": "26.2",
  "name": "Eaglercraft 26.2",
  "group": "vanilla",
  "desc": "The previous big update on eaglercraft.com, with the latest blocks, mobs and features, right in your browser.",
  "scene": {
   "sky": "#f08a5d",
   "sky2": "#5b3a8c",
   "grass": "#6dbb45",
   "dirt": "#86573a",
   "stone": "#7a7684",
   "leaf": "#3d8a2e",
   "sun": "#ffd98a",
   "seed": 7
  },
  "builds": [
   {
    "label": "WASM",
    "play": "https://eaglercraft.com/play?version=26.2",
    "local": "clients/26.2/",
    "dl": "https://cdn.eaglercraft.net/objects/dl/26.2/eaglercraft-26.2-fe8f1237-d6714264.zip"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/eaglercraft-26.2",
    "dl": "",
    "gid": "l-eaglercraft-26-2"
   }
  ]
 },
 {
  "id": "1.21.11",
  "image": "images/1-21-11.webp",
  "pop": 4,
  "title": "1.21.11",
  "name": "Eaglercraft 1.21.11",
  "group": "vanilla",
  "tag": "New",
  "desc": "Minecraft 1.21.11, the Mounts of Mayhem drop, in your browser. Spears, nautilus mounts and zombie horses.",
  "scene": {
   "sky": "#c65a5a",
   "sky2": "#2b2f6b",
   "grass": "#5a9a3a",
   "dirt": "#8a5a34",
   "stone": "#7d7d85",
   "leaf": "#3f7f28",
   "sun": "#ffe3a1",
   "seed": 111
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.21.11-wasm/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "",
    "local": "clients/1.21.11-js/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft%201.21.11%20WASM",
    "dl": "",
    "gid": "l-eaglercraft-1-21-11-wasm"
   },
   {
    "label": "WASM 3",
    "play": "",
    "local": "games/lista/Eaglercraft-1-21-11_wasm",
    "dl": "",
    "gid": "l-eaglercraft-1-21-11-wasm-2"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft-1.21.11-JS",
    "dl": "",
    "gid": "l-eaglercraft-1-21-11-js",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "1.20.6",
  "image": "images/1-20-6.webp",
  "pop": 5,
  "title": "1.20.6",
  "name": "EaglercraftX 1.20.6",
  "group": "vanilla",
  "tag": "New",
  "desc": "Minecraft 1.20.6 in your browser, with armadillos, wolf armor, trial chambers and the crafter. WASM only, so it needs a recent Chrome, Edge or Firefox.",
  "scene": {
   "sky": "#7ec8f5",
   "sky2": "#2f6fbf",
   "grass": "#5a9a3a",
   "dirt": "#8a5a34",
   "stone": "#7d7d85",
   "leaf": "#3f7f28",
   "sun": "#fff3cf",
   "seed": 126
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.20.6-wasm/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft_1.20.6_WASM-GC",
    "dl": "",
    "gid": "l-eaglercraft-1-20-6-wasm-gc"
   }
  ]
 },
 {
  "id": "1.12.2",
  "image": "images/1-12-2.webp",
  "pop": 6,
  "title": "1.12.2",
  "name": "Eaglercraft 1.12.2",
  "group": "vanilla",
  "desc": "The World of Color update. Concrete, glazed terracotta, parrots and the recipe book.",
  "scene": {
   "sky": "#7cc4f0",
   "sky2": "#3f6fb5",
   "grass": "#5fb33c",
   "dirt": "#8a5a34",
   "stone": "#8a8f98",
   "leaf": "#2f7d2a",
   "sun": "#fff6c8",
   "seed": 12
  },
  "builds": [
   {
    "label": "WASM",
    "play": "https://eaglercraft.com/play?version=1.12.2-wasm",
    "local": "clients/1.12.2-wasm/",
    "dl": "https://cdn.eaglercraft.net/objects/dl/1.12.2/eaglercraft1-12-wasm-62da5f39.zip"
   },
   {
    "label": "JS",
    "play": "https://eaglercraft.com/play?version=1.12.2",
    "local": "clients/1.12.2-js/",
    "dl": "https://cdn.eaglercraft.net/objects/dl/1.12.2/eaglercraft1-12-62da5f39.zip"
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft_1.12.2-WASM-GC",
    "dl": "",
    "gid": "l-eaglercraft-1-12-2-wasm-gc"
   }
  ]
 },
 {
  "id": "1.8.8",
  "image": "images/1-8-8.webp",
  "pop": 1,
  "title": "1.8.8",
  "name": "EaglercraftX 1.8.8",
  "group": "vanilla",
  "tag": "Popular",
  "desc": "The favourite for servers and PvP. Classic combat, singleplayer worlds and playing with friends.",
  "scene": {
   "sky": "#9ad3f5",
   "sky2": "#4a86c8",
   "grass": "#5aa83a",
   "dirt": "#8a5a34",
   "stone": "#8a8f98",
   "leaf": "#33802a",
   "sun": "#ffffff",
   "seed": 3
  },
  "builds": [
   {
    "label": "WASM",
    "play": "https://eaglercraft.com/play?version=1.8.8-wasm",
    "local": "clients/1.8.8-wasm/",
    "dl": "https://cdn.eaglercraft.net/objects/dl/1.8.8/eaglercraft1-8-wasm-62da5f39.zip"
   },
   {
    "label": "JS",
    "play": "https://eaglercraft.com/play?version=1.8.8",
    "local": "clients/1.8.8-js/",
    "dl": "https://cdn.eaglercraft.net/objects/dl/1.8.8/eaglercraft1-8-62da5f39.zip"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft%201.8.8%20",
    "dl": "",
    "gid": "l-eaglercraft-1-8-8",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "1.5.2",
  "image": "images/1-5-2.webp",
  "pop": 7,
  "title": "1.5.2",
  "name": "Eaglercraft 1.5.2",
  "group": "vanilla",
  "desc": "The original Eaglercraft, the version that started it all. Simple, light and runs on almost anything.",
  "scene": {
   "sky": "#3b4a7a",
   "sky2": "#141a33",
   "grass": "#4f8f34",
   "dirt": "#6e4a2e",
   "stone": "#6c6f78",
   "leaf": "#2a6324",
   "sun": "#e8ecff",
   "seed": 21
  },
  "builds": [
   {
    "label": "JS",
    "play": "https://eaglercraft.com/play?version=1.5.2",
    "local": "clients/1.5.2/",
    "dl": "https://cdn.eaglercraft.net/objects/dl/1.5.2/Eaglercraft_1.5.2-sp2.01_Offline.zip"
   },
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-1.5.2-WASM-GC",
    "dl": "",
    "gid": "l-eaglercraft-1-5-2-wasm-gc"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft-1.5.2",
    "dl": "",
    "gid": "l-eaglercraft-1-5-2",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ]
 },
 {
  "id": "b1.7.3",
  "image": "images/b1-7-3.webp",
  "pop": 8,
  "title": "Beta 1.7.3",
  "name": "Eaglercraft Beta 1.7.3",
  "group": "vanilla",
  "desc": "Old-school Minecraft as it was in 2011. No hunger, no End, just you and the world.",
  "scene": {
   "sky": "#8ec8ff",
   "sky2": "#6aa0e8",
   "grass": "#79c04a",
   "dirt": "#94603a",
   "stone": "#8d8d8d",
   "leaf": "#4c9a2c",
   "sun": "#ffffff",
   "seed": 42
  },
  "builds": [
   {
    "label": "JS",
    "play": "https://eaglercraft.com/play?version=b1.7.3",
    "local": "clients/b1.7.3/",
    "dl": ""
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Beta_1.7.3",
    "dl": "",
    "gid": "l-beta-1-7-3",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_beta_IndexedDBFilesystem_1_7_3(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "b1.3",
  "image": "images/b1-3.webp",
  "pop": 9,
  "title": "Beta 1.3",
  "name": "Eaglercraft Beta 1.3",
  "group": "vanilla",
  "desc": "Even older Beta Minecraft, with beds, repeaters and the classic early-2011 feel.",
  "scene": {
   "sky": "#9ccfff",
   "sky2": "#5f9de6",
   "grass": "#7cc24c",
   "dirt": "#94603a",
   "stone": "#8d8d8d",
   "leaf": "#4f9d2e",
   "sun": "#ffffff",
   "seed": 33
  },
  "builds": [
   {
    "label": "JS",
    "play": "https://eaglercraft.com/play?version=b1.3",
    "local": "clients/b1.3/",
    "dl": ""
   },
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-Beta-1.3-WASM",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-3-wasm"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft-Beta-1.3-JS",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-3-js"
   },
   {
    "label": "JS 3",
    "play": "",
    "local": "games/lista/eaglercraft-beta-1.3",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-3",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_beta_IndexedDBFilesystem_1_3(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "a1.2.6",
  "image": "images/a1-2-6.webp",
  "pop": 10,
  "title": "Alpha 1.2.6",
  "name": "Eaglercraft Alpha 1.2.6",
  "group": "vanilla",
  "desc": "Minecraft from the Alpha days of 2010. The Nether had just arrived, and the world still felt brand new.",
  "scene": {
   "sky": "#7ea6e0",
   "sky2": "#2f3a6e",
   "grass": "#6aa83e",
   "dirt": "#8a5a34",
   "stone": "#7d7d85",
   "leaf": "#3f7f28",
   "sun": "#c8b8ff",
   "seed": 51
  },
  "builds": [
   {
    "label": "WASM",
    "play": "https://eaglercraft.com/play?version=a1.2.6",
    "local": "clients/a1.2.6-wasm/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "https://eaglercraft.com/play?version=a1.2.6",
    "local": "clients/a1.2.6-offline/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/eaglercraft-alpha-1.2.6-WASM",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-2-6-wasm"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/eaglercraft-alpha-1.2.6",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-2-6",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_Alpha_IndexedDBFilesystem_1_2_6(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "indev",
  "image": "images/indev.webp",
  "pop": 11,
  "title": "Indev",
  "name": "Eaglercraft Indev",
  "group": "vanilla",
  "desc": "One of the earliest builds of Minecraft, from the very beginning. Small worlds and pure early-days building. Pick a build on the card.",
  "scene": {
   "sky": "#a9c8ff",
   "sky2": "#6a8fd8",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 60
  },
  "builds": [
   {
    "ver": "Original",
    "label": "JS",
    "play": "https://eaglercraft.com/play?version=indev",
    "local": "clients/indev/",
    "dl": ""
   },
   {
    "ver": "20100214",
    "label": "WASM",
    "play": "",
    "local": "clients/indev-20100214-wasm/",
    "dl": ""
   },
   {
    "ver": "20100214",
    "label": "JS",
    "play": "",
    "local": "clients/indev-20100214/",
    "dl": ""
   },
   {
    "ver": "20100219",
    "label": "WASM",
    "play": "",
    "local": "clients/indev-20100219-wasm/",
    "dl": ""
   },
   {
    "ver": "20100223",
    "label": "WASM",
    "play": "",
    "local": "clients/indev-20100223-wasm/",
    "dl": ""
   },
   {
    "ver": "Original",
    "label": "JS 2",
    "play": "",
    "local": "games/lista/eagler-indev",
    "dl": "",
    "gid": "l-eagler-indev"
   },
   {
    "ver": "20100214",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Indev_20100214_WASM-GC",
    "dl": "",
    "gid": "l-indev-20100214-wasm-gc"
   },
   {
    "ver": "20100214",
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Indev_20100214_JS",
    "dl": "",
    "gid": "l-indev-20100214-js"
   },
   {
    "ver": "20100218",
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-Indev-20100218-0016-WASM-GC",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100218-0016-wasm-gc"
   },
   {
    "ver": "20100218",
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-Indev-20100218-0016-JS",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100218-0016-js"
   },
   {
    "ver": "20100219",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft%20Indev%2020100219-WASM",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100219-wasm"
   },
   {
    "ver": "20100219",
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft%20Indev%2020100219-JS",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100219-js"
   },
   {
    "ver": "20100223",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft_indev%2020100223_WASM",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100223-wasm"
   },
   {
    "ver": "20100223",
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_indev%2020100223_JS",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100223-js"
   },
   {
    "ver": "20100233",
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft_indev_20100233-wasm",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100233-wasm"
   },
   {
    "ver": "20100233",
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_indev_20100233",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100233"
   }
  ]
 },
 {
  "id": "26.1.2",
  "catalog": true,
  "pop": 13,
  "title": "26.1.2",
  "name": "Eaglercraft 26.1.2",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "An earlier 26.x update, with copper golems, shelves and the copper age blocks.",
  "scene": {
   "sky": "#f0a060",
   "sky2": "#7a3a2a",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 91
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/26.1.2-wasm/",
    "dl": ""
   }
  ]
 },
 {
  "id": "1.19.4",
  "image": "images/1-19-4.webp",
  "pop": 14,
  "title": "1.19.4",
  "name": "EaglercraftX 1.19.4",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The Wild Update: deep dark, the warden, mangrove swamps, frogs and allays.",
  "scene": {
   "sky": "#5a7a9a",
   "sky2": "#1e2a3a",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 98
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.19.4-wasm/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "",
    "local": "clients/1.19.4/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft-1.19.4-WASM-GC",
    "dl": "",
    "gid": "l-eaglercraft-1-19-4-wasm-gc"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft-1.19.4-JS",
    "dl": "",
    "gid": "l-eaglercraft-1-19-4-js"
   }
  ]
 },
 {
  "id": "1.16.5",
  "image": "images/1-16-5.webp",
  "pop": 15,
  "title": "1.16.5",
  "name": "EaglercraftX 1.16.5",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The Nether Update: new biomes, piglins, netherite and respawn anchors.",
  "scene": {
   "sky": "#c0503a",
   "sky2": "#3a0e0e",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 105
  },
  "builds": [
   {
    "label": "JS",
    "play": "",
    "local": "clients/1.16.5/",
    "dl": ""
   },
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/eaglercraft-1.16.5-wasm-gc",
    "dl": "",
    "gid": "l-eaglercraft-1-16-5-wasm-gc"
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft%201.16.5%20WASM",
    "dl": "",
    "gid": "l-eaglercraft-1-16-5-wasm"
   }
  ]
 },
 {
  "id": "1.15.2",
  "image": "images/1-15-2.webp",
  "pop": 16,
  "title": "1.15.2",
  "name": "EaglercraftX 1.15.2",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "Buzzy Bees: bees, beehives and honey blocks.",
  "scene": {
   "sky": "#ffd36b",
   "sky2": "#d08a20",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 112
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.15.2-wasm/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "",
    "local": "clients/1.15.2/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft-1.15.2-WASM_GC",
    "dl": "",
    "gid": "l-eaglercraft-1-15-2-wasm-gc"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft-1.15.2-JS",
    "dl": "",
    "gid": "l-eaglercraft-1-15-2-js",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_12_2_(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "1.14.4",
  "image": "images/1-14-4.webp",
  "pop": 17,
  "title": "1.14.4",
  "name": "EaglercraftX 1.14.4",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "Village & Pillage: new villages, pillagers, raids and the bell.",
  "scene": {
   "sky": "#9ad0f0",
   "sky2": "#4a86c8",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 119
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.14.4-wasm/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft_1.14.4_WASM-GC",
    "dl": "",
    "gid": "l-eaglercraft-1-14-4-wasm-gc"
   }
  ]
 },
 {
  "id": "1.13.2",
  "pop": 18,
  "title": "1.13.2",
  "name": "EaglercraftX 1.13.2",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "Update Aquatic: coral reefs, shipwrecks, dolphins, tridents and swimming.",
  "scene": {
   "sky": "#3ac0d0",
   "sky2": "#0e3a6a",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 126
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.13.2-wasm/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft%201.13.2-WASM",
    "dl": "",
    "gid": "l-eaglercraft-1-13-2-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-1.13.2-JS",
    "dl": "",
    "gid": "l-eaglercraft-1-13-2-js",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_Beta_1(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "1.9.4",
  "catalog": true,
  "pop": 19,
  "title": "1.9.4",
  "name": "EaglercraftX 1.9.4",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The Combat Update: shields, dual wielding, end cities and elytra.",
  "scene": {
   "sky": "#b08ad0",
   "sky2": "#3a2a5a",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 133
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.9.4-wasm/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "",
    "local": "clients/1.9.4/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft-1.9.4-WASM-GC",
    "dl": "",
    "gid": "l-eaglercraft-1-9-4-wasm-gc"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft-1.9.4-JS",
    "dl": "",
    "gid": "l-eaglercraft-1-9-4-js"
   }
  ]
 },
 {
  "id": "1.7.10",
  "catalog": true,
  "pop": 20,
  "title": "1.7.10",
  "name": "EaglercraftX 1.7.10",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The Update that Changed the World: new biomes, flowers and fishing.",
  "scene": {
   "sky": "#8ad08a",
   "sky2": "#2a6a3a",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 140
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.7.10-wasm/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft%201.7.10-Javascript",
    "dl": "",
    "gid": "l-eaglercraft-1-7-10-javascript"
   }
  ]
 },
 {
  "id": "1.6.4",
  "catalog": true,
  "pop": 21,
  "title": "1.6.4",
  "name": "Eaglercraft 1.6.4",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The Horse Update: horses, donkeys, leads and hay bales.",
  "scene": {
   "sky": "#e0b080",
   "sky2": "#6a4a2a",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 147
  },
  "builds": [
   {
    "label": "JS",
    "play": "",
    "local": "clients/1.6.4-offline/",
    "dl": ""
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft%201.6.4",
    "dl": "",
    "gid": "l-eaglercraft-1-6-4",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ]
 },
 {
  "id": "1.4.7",
  "catalog": true,
  "pop": 22,
  "title": "1.4.7",
  "name": "Eaglercraft 1.4.7",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The Pretty Scary Update: withers, witches, bats and item frames.",
  "scene": {
   "sky": "#4a3a6a",
   "sky2": "#140e24",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 154
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.4.7-wasm/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "",
    "local": "clients/1.4.7/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft_1.4.7-WASM",
    "dl": "",
    "gid": "l-eaglercraft-1-4-7-wasm"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft_1.4.7-JS",
    "dl": "",
    "gid": "l-eaglercraft-1-4-7-js"
   }
  ]
 },
 {
  "id": "1.3.2",
  "catalog": true,
  "pop": 23,
  "title": "1.3.2",
  "name": "Eaglercraft 1.3.2",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "Trading with villagers, emeralds, ender chests and tripwires.",
  "scene": {
   "sky": "#7ad0a0",
   "sky2": "#2a6a5a",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 161
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.3.2-wasm/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_1_3_2",
    "dl": "",
    "gid": "l-eaglercraft-1-3-2",
    "nuvem": {
     "bancos": "^_dev_arlenh7_eaglercraft_internal_PlatformFilesystem_1(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "1.2.5",
  "catalog": true,
  "pop": 24,
  "title": "1.2.5",
  "name": "Eaglercraft 1.2.5",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "Jungles, ocelots, iron golems and redstone lamps.",
  "scene": {
   "sky": "#6ab04a",
   "sky2": "#1e4a1e",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 168
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.2.5-wasm/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft_1.2.5_wasm",
    "dl": "",
    "gid": "l-eaglercraft-1-2-5-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_1.2.5_JS",
    "dl": "",
    "gid": "l-eaglercraft-1-2-5-js"
   }
  ]
 },
 {
  "id": "1.2.3",
  "catalog": true,
  "pop": 25,
  "title": "1.2.3",
  "name": "Eaglercraft 1.2.3",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The first 1.2 release, with jungle biomes and taller worlds.",
  "scene": {
   "sky": "#7ac05a",
   "sky2": "#2a5a2a",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 175
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.2.3-wasm/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "",
    "local": "clients/1.2.3/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft_1.2.3_WASM-GC",
    "dl": "",
    "gid": "l-eaglercraft-1-2-3-wasm-gc"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft_1.2.3_JS",
    "dl": "",
    "gid": "l-eaglercraft-1-2-3-js"
   }
  ]
 },
 {
  "id": "1.1",
  "catalog": true,
  "pop": 26,
  "title": "1.1",
  "name": "Eaglercraft 1.1",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "Spawn eggs, superflat worlds and more languages.",
  "scene": {
   "sky": "#9ac8f0",
   "sky2": "#5a8ad0",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 182
  },
  "builds": [
   {
    "label": "JS",
    "play": "",
    "local": "clients/1.1/",
    "dl": ""
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft_1.1",
    "dl": "",
    "gid": "l-eaglercraft-1-1",
    "nuvem": {
     "bancos": "^_dev_arlenh7_eaglercraft_internal_PlatformFilesystem_1(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "1.0",
  "catalog": true,
  "pop": 27,
  "title": "1.0",
  "name": "Eaglercraft 1.0",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The full release of Minecraft: the End, the Ender Dragon, enchanting and brewing.",
  "scene": {
   "sky": "#3a2a4a",
   "sky2": "#0e0a14",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 189
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/1.0-wasm-offline/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "",
    "local": "clients/1.0-offline/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft-1.0-WASM-GC",
    "dl": "",
    "gid": "l-eaglercraft-1-0-wasm-gc"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft-1.0",
    "dl": "",
    "gid": "l-eaglercraft-1-0"
   }
  ]
 },
 {
  "id": "b1.9",
  "catalog": true,
  "pop": 28,
  "title": "Beta 1.9",
  "name": "Eaglercraft Beta 1.9",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The last Beta pre-release: the End, enchanting and brewing for the first time.",
  "scene": {
   "sky": "#5a4a7a",
   "sky2": "#1a1430",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 196
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/b1.9-wasm/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "",
    "local": "clients/b1.9/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta_1.9_pre_5_WASM",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-9-pre-5-wasm"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta_1.9_pre_5",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-9-pre-5"
   }
  ]
 },
 {
  "id": "b1.8.1",
  "catalog": true,
  "pop": 29,
  "title": "Beta 1.8.1",
  "name": "Eaglercraft Beta 1.8.1",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The Adventure Update: hunger, sprinting, villages, strongholds and creative mode.",
  "scene": {
   "sky": "#9ac8f0",
   "sky2": "#4a7ab0",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 203
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "clients/b1.8.1-wasm/",
    "dl": ""
   },
   {
    "label": "JS",
    "play": "",
    "local": "clients/b1.8.1/",
    "dl": ""
   },
   {
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft_beta%201.8.1_WASM",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-8-1-wasm"
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft%20beta%201.8.1",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-8-1"
   }
  ]
 },
 {
  "id": "b1.6.4",
  "catalog": true,
  "pop": 30,
  "title": "Beta 1.6.4",
  "name": "Eaglercraft Beta 1.6.4",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "Trapdoors, tall grass, dead bushes and maps in the Nether.",
  "scene": {
   "sky": "#a0c8e8",
   "sky2": "#5a88c0",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 210
  },
  "builds": [
   {
    "label": "JS",
    "play": "",
    "local": "clients/b1.6.4/",
    "dl": ""
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Beta-1.6.4",
    "dl": "",
    "gid": "l-beta-1-6-4",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_0_30_(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "b1.1",
  "catalog": true,
  "pop": 31,
  "title": "Beta 1.1",
  "name": "Eaglercraft Beta 1.1",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "Early Beta Minecraft from early 2011.",
  "scene": {
   "sky": "#a0d0ff",
   "sky2": "#6a9ae0",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 217
  },
  "builds": [
   {
    "label": "JS",
    "play": "",
    "local": "clients/b1.1-offline/",
    "dl": ""
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft_b1.1",
    "dl": "",
    "gid": "l-eaglercraft-b1-1",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_Beta_1(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "b1.0.2",
  "catalog": true,
  "pop": 32,
  "title": "Beta 1.0.2",
  "name": "Eaglercraft Beta 1.0.2",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The very first Beta of Minecraft, from December 2010.",
  "scene": {
   "sky": "#a8d4ff",
   "sky2": "#70a0e8",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 224
  },
  "builds": [
   {
    "label": "JS",
    "play": "",
    "local": "clients/b1.0.2/",
    "dl": ""
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta_1.0.2",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-0-2",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "alpha-1.0",
  "catalog": true,
  "pop": 33,
  "title": "Alpha 1.0",
  "name": "Eaglercraft Alpha 1.0",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "Alpha 1.0 builds from mid 2010, the first Survival Test era. Pick a build on the card.",
  "scene": {
   "sky": "#8aa6e0",
   "sky2": "#2f3a6e",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 231
  },
  "builds": [
   {
    "ver": "a1.0.16_02",
    "label": "WASM",
    "play": "",
    "local": "clients/a1.0.16_02-wasm/",
    "dl": ""
   },
   {
    "ver": "a1.0.6_03",
    "label": "JS",
    "play": "",
    "local": "clients/a1.0.6_03/",
    "dl": ""
   },
   {
    "ver": "a1.0.4",
    "label": "JS",
    "play": "",
    "local": "clients/a1.0.4/",
    "dl": ""
   },
   {
    "ver": "a1.0.1_01",
    "label": "JS",
    "play": "",
    "local": "clients/a1.0.1_01/",
    "dl": ""
   },
   {
    "ver": "a1.0.1_01",
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Alpha%201.0.1_01-JS",
    "dl": "",
    "gid": "l-alpha-1-0-1-01-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_24_03_(?:worlds)?$"
    }
   },
   {
    "ver": "a1.0.4",
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Alpha%201.0.4-JS",
    "dl": "",
    "gid": "l-alpha-1-0-4-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_24_03_(?:worlds)?$"
    }
   },
   {
    "ver": "a1.0.6_03",
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft%20Alpha%201.0.6_03",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-0-6-03",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_0_30_(?:worlds)?$"
    }
   },
   {
    "ver": "a1.0.16_02",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Eaglercraft%20alpha%201.0.16_02-WASM",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-0-16-02-wasm"
   },
   {
    "ver": "a1.0.16_02",
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft%20alpha%201.0.16_02-JS",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-0-16-02-js"
   }
  ]
 },
 {
  "id": "classic",
  "catalog": true,
  "pop": 34,
  "title": "Classic",
  "name": "Eaglercraft Classic",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "Minecraft Classic from 2009, from c0.0.11a to c0.30. Pick a build on the card.",
  "scene": {
   "sky": "#9ccfff",
   "sky2": "#5f9de6",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 245
  },
  "builds": [
   {
    "ver": "c0.30",
    "label": "JS",
    "play": "",
    "local": "clients/c0.30-offline/",
    "dl": ""
   },
   {
    "ver": "c0.0.25a_05",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.25a_05-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.24a_03",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.24a_03-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.23a_01",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.23a_01-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.22a_05",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.22a_05-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.21a",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.21a-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.20a_02",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.20a_02-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.19a_06",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.19a_06-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.18a_02",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.18a_02-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.17a",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.17a-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.16a_02",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.16a_02-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.15a",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.15a-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.14a_08",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.14a_08-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.13a_03",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.13a_03-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.12a_03",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.12a_03-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.11a",
    "label": "WASM",
    "play": "",
    "local": "clients/c0.0.11a-wasm/",
    "dl": ""
   },
   {
    "ver": "c0.0.11a",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.11a-WASM",
    "dl": "",
    "gid": "l-classic-0-0-11a-wasm"
   },
   {
    "ver": "c0.0.11a",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.11a-JS",
    "dl": "",
    "gid": "l-classic-0-0-11a-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_11_a_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.12a_03",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.12a_3-WASM",
    "dl": "",
    "gid": "l-classic-0-0-12a-3-wasm"
   },
   {
    "ver": "c0.0.12a_03",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.12a_3-JS",
    "dl": "",
    "gid": "l-classic-0-0-12a-3-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_12_a_03_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.13a_03",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.13a_3-WASM",
    "dl": "",
    "gid": "l-classic-0-0-13a-3-wasm"
   },
   {
    "ver": "c0.0.13a_03",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.13a_3-JS",
    "dl": "",
    "gid": "l-classic-0-0-13a-3-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_13_a_03_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.14a_08",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.14a_8-WASM",
    "dl": "",
    "gid": "l-classic-0-0-14a-8-wasm"
   },
   {
    "ver": "c0.0.14a_08",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.14a_8-JS",
    "dl": "",
    "gid": "l-classic-0-0-14a-8-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_14_a_08_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.15a",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.15a-WASM",
    "dl": "",
    "gid": "l-classic-0-0-15a-wasm"
   },
   {
    "ver": "c0.0.15a",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.15a-JS",
    "dl": "",
    "gid": "l-classic-0-0-15a-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_15_a_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.16a_02",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.16a_2-WASM",
    "dl": "",
    "gid": "l-classic-0-0-16a-2-wasm"
   },
   {
    "ver": "c0.0.16a_02",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.16a_2-JS",
    "dl": "",
    "gid": "l-classic-0-0-16a-2-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_16_a_02_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.17a",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.17a-WASM",
    "dl": "",
    "gid": "l-classic-0-0-17a-wasm"
   },
   {
    "ver": "c0.0.17a",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.17a-JS",
    "dl": "",
    "gid": "l-classic-0-0-17a-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_17_a_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.18a_02",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.18a_2-WASM",
    "dl": "",
    "gid": "l-classic-0-0-18a-2-wasm"
   },
   {
    "ver": "c0.0.18a_02",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.18a_2-JS",
    "dl": "",
    "gid": "l-classic-0-0-18a-2-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_18_a_02_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.19a_06",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.19a_6-WASM",
    "dl": "",
    "gid": "l-classic-0-0-19a-6-wasm"
   },
   {
    "ver": "c0.0.19a_06",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.19a_6-JS",
    "dl": "",
    "gid": "l-classic-0-0-19a-6-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_19_a_06_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.20a_02",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.20_2-WASM",
    "dl": "",
    "gid": "l-classic-0-0-20-2-wasm"
   },
   {
    "ver": "c0.0.20a_02",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.20_2-JS",
    "dl": "",
    "gid": "l-classic-0-0-20-2-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_20_a_02_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.21a",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.21a-WASM",
    "dl": "",
    "gid": "l-classic-0-0-21a-wasm"
   },
   {
    "ver": "c0.0.21a",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.21a-JS",
    "dl": "",
    "gid": "l-classic-0-0-21a-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_21_a_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.22a_05",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.22a_5-WASM",
    "dl": "",
    "gid": "l-classic-0-0-22a-5-wasm"
   },
   {
    "ver": "c0.0.22a_05",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.22a_5-JS",
    "dl": "",
    "gid": "l-classic-0-0-22a-5-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_22_a_05_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.23a_01",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.0.23a_01-WASM",
    "dl": "",
    "gid": "l-classic-0-0-23a-01-wasm"
   },
   {
    "ver": "c0.0.23a_01",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.23a_01-JS",
    "dl": "",
    "gid": "l-classic-0-0-23a-01-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_23_a_01_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.24a_03",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.24_3-WASM",
    "dl": "",
    "gid": "l-classic-0-24-3-wasm"
   },
   {
    "ver": "c0.0.24a_03",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.24_3-JS",
    "dl": "",
    "gid": "l-classic-0-24-3-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_24_03_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.0.25a_05",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Classic%200.25_5-WASM",
    "dl": "",
    "gid": "l-classic-0-25-5-wasm"
   },
   {
    "ver": "c0.0.25a_05",
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.25_5-JS",
    "dl": "",
    "gid": "l-classic-0-25-5-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_25_05_(?:worlds)?$"
    }
   },
   {
    "ver": "c0.30",
    "label": "WASM",
    "play": "",
    "local": "games/lista/classic-0.30_WASM",
    "dl": "",
    "gid": "l-classic-0-30-wasm"
   },
   {
    "ver": "c0.30",
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Classic%200.30-JS",
    "dl": "",
    "gid": "l-classic-0-30-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_30_(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "pre-classic",
  "catalog": true,
  "pop": 35,
  "title": "Pre-Classic",
  "name": "Eaglercraft Pre-Classic",
  "group": "vanilla",
  "credit": "Beacon Launcher",
  "desc": "The very first Minecraft builds (rd), from May 2009. Pick a build on the card.",
  "scene": {
   "sky": "#b8d8ff",
   "sky2": "#80a8e8",
   "grass": "#5fae3a",
   "dirt": "#7d5233",
   "stone": "#808080",
   "leaf": "#3a8a26",
   "sun": "#ffffff",
   "seed": 252
  },
  "builds": [
   {
    "ver": "rd-161348",
    "label": "WASM",
    "play": "",
    "local": "clients/rd-161348-wasm/",
    "dl": ""
   },
   {
    "ver": "rd-160052",
    "label": "WASM",
    "play": "",
    "local": "clients/rd-160052-wasm/",
    "dl": ""
   },
   {
    "ver": "rd-132328",
    "label": "WASM",
    "play": "",
    "local": "clients/rd-132328-wasm-offline/",
    "dl": ""
   },
   {
    "ver": "rd-132328",
    "label": "JS",
    "play": "",
    "local": "clients/rd-132328-offline/",
    "dl": ""
   },
   {
    "ver": "rd-132211",
    "label": "WASM",
    "play": "",
    "local": "clients/rd-132211-wasm-offline/",
    "dl": ""
   },
   {
    "ver": "rd-132211",
    "label": "JS",
    "play": "",
    "local": "clients/rd-132211-offline/",
    "dl": ""
   },
   {
    "ver": "rd-131655",
    "label": "WASM",
    "play": "",
    "local": "clients/rd-131655-wasm/",
    "dl": ""
   },
   {
    "ver": "rd-131655",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/rd-131655-WASM",
    "dl": "",
    "gid": "l-rd-131655-wasm"
   },
   {
    "ver": "rd-131655",
    "label": "JS",
    "play": "",
    "local": "games/lista/rd-131655-JS",
    "dl": "",
    "gid": "l-rd-131655-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_131655_(?:worlds)?$"
    }
   },
   {
    "ver": "rd-132211",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/rd-132211-WASM",
    "dl": "",
    "gid": "l-rd-132211-wasm"
   },
   {
    "ver": "rd-132211",
    "label": "JS 2",
    "play": "",
    "local": "games/lista/rd-132211-JS",
    "dl": "",
    "gid": "l-rd-132211-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_132211_(?:worlds)?$"
    }
   },
   {
    "ver": "rd-132328",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/rd-132328-WASM",
    "dl": "",
    "gid": "l-rd-132328-wasm"
   },
   {
    "ver": "rd-132328",
    "label": "JS 2",
    "play": "",
    "local": "games/lista/rd-132328-JS",
    "dl": "",
    "gid": "l-rd-132328-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_132328_(?:worlds)?$"
    }
   },
   {
    "ver": "rd-160052",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/pre-release-160052",
    "dl": "",
    "gid": "l-pre-release-160052"
   },
   {
    "ver": "rd-160052",
    "label": "JS",
    "play": "",
    "local": "games/lista/rd-160052-JS",
    "dl": "",
    "gid": "l-rd-160052-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_160052_(?:worlds)?$"
    }
   },
   {
    "ver": "rd-161348",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/rd-161348-WASM",
    "dl": "",
    "gid": "l-rd-161348-wasm"
   },
   {
    "ver": "rd-161348",
    "label": "JS",
    "play": "",
    "local": "games/lista/rd-161348-JS",
    "dl": "",
    "gid": "l-rd-161348-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_161348_(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "bedrock",
  "image": "images/bedrock.webp",
  "pop": 12,
  "title": "Bedrock",
  "name": "Eaglercraft Bedrock",
  "group": "vanilla",
  "edition": "bedrock",
  "desc": "Minecraft Bedrock Edition running right in your browser. It opens in its own tab, and the first start takes a while.",
  "credit": "Jon",
  "scene": {
   "sky": "#b48cf0",
   "sky2": "#4a3a9c",
   "grass": "#4fae6a",
   "dirt": "#9a5a3a",
   "stone": "#7d7d85",
   "leaf": "#2f8a4a",
   "sun": "#ffe08a",
   "seed": 70
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "clients/bedrock/",
    "isolated": true,
    "net": "https://feather.jonstearns00-3.workers.dev/",
    "dl": ""
   }
  ]
 },
 {
  "id": "enhanced",
  "image": "images/enhanced.webp",
  "banner": "images/enhanced-banner.webp",
  "pop": 1,
  "title": "Enhanced",
  "name": "Enhanced Client",
  "group": "modded",
  "edition": "hylex",
  "tag": "New",
  "desc": "Eaglercraft 1.14.4 but better!",
  "credit": "Hylex Clients",
  "site": "https://st4rf1re.space/",
  "scene": {
   "sky": "#7f8cff",
   "sky2": "#1c1f4a",
   "grass": "#5aa84a",
   "dirt": "#7a4a30",
   "stone": "#767a8a",
   "leaf": "#2d6d34",
   "sun": "#e9ecff",
   "seed": 41
  },
  "builds": [
   {
    "ver": "1.14.4",
    "label": "WASM",
    "play": "",
    "local": "clients/enhanced-1.14.4-wasm/",
    "dl": ""
   }
  ]
 },
 {
  "id": "modpackv1",
  "image": "images/modpackv1.webp",
  "banner": "images/modpackv1-banner.webp",
  "pop": 2,
  "title": "Modpack V1",
  "name": "Modpack Version 1",
  "group": "modded",
  "edition": "hylex",
  "desc": "The Eaglercraft 1.14.4 Modpack Version 1, packed with mods ported from Minecraft.",
  "credit": "Hylex Clients",
  "site": "https://st4rf1re.space/",
  "scene": {
   "sky": "#6fc0a0",
   "sky2": "#123a3a",
   "grass": "#5aa84a",
   "dirt": "#7a4a30",
   "stone": "#767a8a",
   "leaf": "#2d6d34",
   "sun": "#eafff4",
   "seed": 52
  },
  "builds": [
   {
    "ver": "1.14.4",
    "label": "WASM",
    "play": "",
    "local": "clients/modpack-1.14.4-wasm/",
    "dl": ""
   }
  ]
 },
 {
  "id": "festivecraft",
  "image": "images/festivecraft.webp",
  "banner": "images/festivecraft-banner.webp",
  "pop": 3,
  "title": "FestiveCraft",
  "name": "Halloween FestiveCraft",
  "group": "modded",
  "edition": "hylex",
  "desc": "A spooky Halloween Eaglercraft 1.8.8 client.",
  "credit": "Hylex Clients",
  "site": "https://st4rf1re.space/",
  "scene": {
   "sky": "#ff8a3a",
   "sky2": "#2a0f20",
   "grass": "#5a7a2a",
   "dirt": "#5a3020",
   "stone": "#5a5058",
   "leaf": "#3a4a1a",
   "sun": "#ffd36b",
   "seed": 31
  },
  "builds": [
   {
    "ver": "1.8.8",
    "label": "WASM",
    "play": "",
    "local": "clients/festivecraft-1.8.8-wasm/",
    "dl": ""
   }
  ]
 },
 {
  "id": "modpack-ultimate",
  "image": "images/modpack-ultimate.webp",
  "banner": "images/modpack-ultimate-banner.webp",
  "pop": 1,
  "title": "Ultimate",
  "name": "Ultimate Modpack",
  "group": "modded",
  "edition": "official",
  "desc": "The biggest pack: every mod from the other packs in one game.",
  "credit": "lax1dude",
  "site": "https://eaglercraft.com/",
  "scene": {
   "sky": "#6a5acd",
   "sky2": "#24184f",
   "grass": "#4fae6a",
   "dirt": "#7a4a2e",
   "stone": "#6f6a80",
   "leaf": "#2d7a3a",
   "sun": "#ffd36b",
   "seed": 81
  },
  "builds": [
   {
    "ver": "1.6.4",
    "label": "WASM",
    "play": "",
    "local": "clients/modpacks/ultimate-wasm/",
    "dl": ""
   },
   {
    "ver": "1.6.4",
    "label": "JS",
    "play": "",
    "local": "clients/modpacks/ultimate/",
    "dl": ""
   }
  ]
 },
 {
  "id": "modpack-explore",
  "image": "images/modpack-explore.webp",
  "banner": "images/modpack-explore-banner.webp",
  "pop": 2,
  "title": "Explore",
  "name": "Explore Modpack",
  "group": "modded",
  "edition": "official",
  "desc": "Adventure mods with new places to find and things to fight.",
  "credit": "lax1dude",
  "site": "https://eaglercraft.com/",
  "scene": {
   "sky": "#59b7ff",
   "sky2": "#12406e",
   "grass": "#58b04a",
   "dirt": "#7f5236",
   "stone": "#7c8394",
   "leaf": "#2f7d3a",
   "sun": "#fff3c4",
   "seed": 101
  },
  "builds": [
   {
    "ver": "1.6.4",
    "label": "WASM",
    "play": "",
    "local": "clients/modpacks/explore-wasm/",
    "dl": ""
   },
   {
    "ver": "1.6.4",
    "label": "JS",
    "play": "",
    "local": "clients/modpacks/explore/",
    "dl": ""
   }
  ]
 },
 {
  "id": "modpack-tech",
  "image": "images/modpack-tech.webp",
  "banner": "images/modpack-tech-banner.webp",
  "pop": 3,
  "title": "Tech",
  "name": "Tech Modpack",
  "group": "modded",
  "edition": "official",
  "desc": "Machines, power and automation mods.",
  "credit": "lax1dude",
  "site": "https://eaglercraft.com/",
  "scene": {
   "sky": "#8a9bb0",
   "sky2": "#263241",
   "grass": "#5a8f4a",
   "dirt": "#6a4a34",
   "stone": "#8a8f99",
   "leaf": "#2f6a34",
   "sun": "#ffe9a8",
   "seed": 102
  },
  "builds": [
   {
    "ver": "1.6.4",
    "label": "WASM",
    "play": "",
    "local": "clients/modpacks/tech-wasm/",
    "dl": ""
   },
   {
    "ver": "1.6.4",
    "label": "JS",
    "play": "",
    "local": "clients/modpacks/tech/",
    "dl": ""
   }
  ]
 },
 {
  "id": "modpack-magic",
  "image": "images/modpack-magic.webp",
  "banner": "images/modpack-magic-banner.webp",
  "pop": 4,
  "title": "Magic",
  "name": "Magic Modpack",
  "group": "modded",
  "edition": "official",
  "desc": "Spells, wands and magic mods.",
  "credit": "lax1dude",
  "site": "https://eaglercraft.com/",
  "scene": {
   "sky": "#c06bff",
   "sky2": "#2b0f4a",
   "grass": "#4fa86a",
   "dirt": "#6a3d52",
   "stone": "#6e5f88",
   "leaf": "#2d6d4a",
   "sun": "#ffd6ff",
   "seed": 103
  },
  "builds": [
   {
    "ver": "1.6.4",
    "label": "WASM",
    "play": "",
    "local": "clients/modpacks/magic-wasm/",
    "dl": ""
   },
   {
    "ver": "1.6.4",
    "label": "JS",
    "play": "",
    "local": "clients/modpacks/magic/",
    "dl": ""
   }
  ]
 },
 {
  "id": "modpack-skyfactory",
  "image": "images/modpack-skyfactory.webp",
  "banner": "images/modpack-skyfactory-banner.webp",
  "pop": 5,
  "title": "Sky Factory",
  "name": "Sky Factory Modpack",
  "group": "modded",
  "edition": "official",
  "desc": "Start on a tiny island in the sky and build everything up from there.",
  "credit": "lax1dude",
  "site": "https://eaglercraft.com/",
  "scene": {
   "sky": "#7fd3ff",
   "sky2": "#1e5d8a",
   "grass": "#5ab84a",
   "dirt": "#7a4a30",
   "stone": "#8a8f99",
   "leaf": "#2f7d3a",
   "sun": "#ffffff",
   "seed": 104
  },
  "builds": [
   {
    "ver": "1.6.4",
    "label": "WASM",
    "play": "",
    "local": "clients/modpacks/skyfactory-wasm/",
    "dl": ""
   },
   {
    "ver": "1.6.4",
    "label": "JS",
    "play": "",
    "local": "clients/modpacks/skyfactory/",
    "dl": ""
   }
  ]
 },
 {
  "id": "modpack-lite",
  "image": "images/modpack-lite.webp",
  "banner": "images/modpack-lite-banner.webp",
  "pop": 6,
  "title": "Lite",
  "name": "Lite Modpack",
  "group": "modded",
  "edition": "official",
  "desc": "A smaller pack that runs better on slower computers and Chromebooks.",
  "credit": "lax1dude",
  "site": "https://eaglercraft.com/",
  "scene": {
   "sky": "#9fe0b0",
   "sky2": "#1f4f3a",
   "grass": "#62b85a",
   "dirt": "#7a5236",
   "stone": "#7c8890",
   "leaf": "#348a3e",
   "sun": "#f4fff0",
   "seed": 105
  },
  "builds": [
   {
    "ver": "1.6.4",
    "label": "WASM",
    "play": "",
    "local": "clients/modpacks/lite-wasm/",
    "dl": ""
   },
   {
    "ver": "1.6.4",
    "label": "JS",
    "play": "",
    "local": "clients/modpacks/lite/",
    "dl": ""
   }
  ]
 },
 {
  "id": "modpack-vanilla",
  "image": "images/modpack-vanilla.webp",
  "banner": "images/modpack-vanilla-banner.webp",
  "pop": 7,
  "title": "Vanilla+",
  "name": "Vanilla+ Modpack",
  "group": "modded",
  "edition": "official",
  "desc": "Feels like normal Minecraft, with a few handy mods added.",
  "credit": "lax1dude",
  "site": "https://eaglercraft.com/",
  "scene": {
   "sky": "#8fc8ff",
   "sky2": "#2a4f88",
   "grass": "#5ab04a",
   "dirt": "#7f5236",
   "stone": "#7c8394",
   "leaf": "#2f7d3a",
   "sun": "#fff7d0",
   "seed": 106
  },
  "builds": [
   {
    "ver": "1.6.4",
    "label": "WASM",
    "play": "",
    "local": "clients/modpacks/vanilla-wasm/",
    "dl": ""
   },
   {
    "ver": "1.6.4",
    "label": "JS",
    "play": "",
    "local": "clients/modpacks/vanilla/",
    "dl": ""
   }
  ]
 },
 {
  "id": "dylan",
  "image": "images/dylan.webp",
  "banner": "images/dylan-banner.webp",
  "pop": 23,
  "title": "Dylan",
  "name": "Dylan Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "desc": "DylanClient, an Eaglercraft 26.3 client from the LumiMC community.",
  "scene": {
   "sky": "#8fb8ff",
   "sky2": "#1d2f66",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#7a7f88",
   "leaf": "#2c6d27",
   "sun": "#fff6d8",
   "seed": 92
  },
  "builds": [
   {
    "ver": "26.3",
    "label": "WASM",
    "play": "",
    "local": "clients/dylan-26.3/",
    "dl": ""
   }
  ]
 },
 {
  "id": "chromium",
  "image": "images/chromium.webp",
  "banner": "images/chromium-banner.webp",
  "pop": 11,
  "title": "Chromium",
  "name": "Chromium Client",
  "group": "modded",
  "edition": "modded",
  "desc": "A modded Eaglercraft client that brings Minecraft 26.2 to your browser, with mods built in. The Launcher lets you pick mods like Sodium and Iris shaders; Standard and Shaders start the game straight away.",
  "scene": {
   "sky": "#4aa8ff",
   "sky2": "#0f3a7a",
   "grass": "#4fb34a",
   "dirt": "#7f5236",
   "stone": "#7a8494",
   "leaf": "#2b7d3a",
   "sun": "#fff7c8",
   "seed": 88
  },
  "site": "https://chromiumclient.com/",
  "builds": [
   {
    "ver": "26.2 · Launcher",
    "label": "WASM",
    "play": "",
    "local": "clients/chromium-26.2/Chromium%20Launcher",
    "dl": ""
   },
   {
    "ver": "26.2 · Standard",
    "label": "WASM",
    "play": "",
    "local": "clients/chromium-26.2/Chromium-Client-vanilla",
    "dl": ""
   },
   {
    "ver": "26.2 · Shaders",
    "label": "WASM",
    "play": "",
    "local": "clients/chromium-26.2/Chromium-Client-shaders",
    "dl": ""
   }
  ]
 },
 {
  "id": "oneclient",
  "image": "images/oneclient.webp",
  "banner": "images/oneclient-banner.webp",
  "pop": 24,
  "title": "OneClient",
  "name": "OneClient 26.2 (unofficial port)",
  "group": "modded",
  "edition": "ported",
  "tag": "New",
  "desc": "An unofficial port of OneClient to Minecraft 26.2, made by the Chromium Client team, with 69 mods built in. WASM only, so use a recent Chrome, Edge or Firefox.",
  "credit": "Chromium Client",
  "site": "https://chromiumclient.com/",
  "scene": {
   "sky": "#8a3dff",
   "sky2": "#1a0b3d",
   "grass": "#4fb34a",
   "dirt": "#7f5236",
   "stone": "#6e6a80",
   "leaf": "#2b7d3a",
   "sun": "#ffd6f5",
   "seed": 124
  },
  "builds": [
   {
    "ver": "26.2",
    "label": "WASM",
    "play": "",
    "local": "clients/oneclient-26.2/",
    "dl": ""
   }
  ]
 },
 {
  "id": "lunar",
  "image": "images/lunar.webp",
  "banner": "images/lunar-banner.webp",
  "pop": 24,
  "title": "Lunar",
  "name": "Lunar 26.2 (unofficial port)",
  "group": "modded",
  "edition": "ported",
  "tag": "New",
  "desc": "An unofficial port of Lunar Client to Minecraft 26.2, made by the Chromium Client team. WASM only, so use a recent Chrome, Edge or Firefox.",
  "credit": "Chromium Client",
  "site": "https://chromiumclient.com/",
  "scene": {
   "sky": "#3d7dff",
   "sky2": "#0b1a3d",
   "grass": "#4fb34a",
   "dirt": "#7f5236",
   "stone": "#6a7080",
   "leaf": "#2b7d3a",
   "sun": "#d6ecff",
   "seed": 125
  },
  "builds": [
   {
    "ver": "26.2",
    "label": "WASM",
    "play": "",
    "local": "clients/lunar-26.2/",
    "dl": ""
   }
  ]
 },
 {
  "id": "dawn",
  "image": "images/dawn.webp",
  "banner": "images/dawn-banner.webp",
  "pop": 24,
  "title": "Dawn",
  "name": "Dawn 26.2 (unofficial port)",
  "group": "modded",
  "edition": "ported",
  "tag": "New",
  "desc": "An unofficial port of Dawn Client to Minecraft 26.2, made by the Chromium Client team. WASM only, so use a recent Chrome, Edge or Firefox.",
  "credit": "Chromium Client",
  "site": "https://chromiumclient.com/",
  "scene": {
   "sky": "#ff9a5c",
   "sky2": "#3d1a3d",
   "grass": "#4fb34a",
   "dirt": "#7f5236",
   "stone": "#7a6a70",
   "leaf": "#2b7d3a",
   "sun": "#ffe2b8",
   "seed": 126
  },
  "builds": [
   {
    "ver": "26.2",
    "label": "WASM",
    "play": "",
    "local": "clients/dawn-26.2/",
    "dl": ""
   }
  ]
 },
 {
  "id": "resent",
  "image": "images/resent.webp",
  "banner": "images/resent-banner.webp",
  "pop": 13,
  "title": "Resent",
  "name": "Resent Client",
  "group": "modded",
  "edition": "modded",
  "tag": "PvP",
  "desc": "A popular 1.8.8 PvP client with keystrokes, a movable HUD and built-in PvP mods.",
  "scene": {
   "sky": "#ff6b6b",
   "sky2": "#5a1030",
   "grass": "#5aa83a",
   "dirt": "#7a3d24",
   "stone": "#6e5a5a",
   "leaf": "#33802a",
   "sun": "#ffe0e0",
   "seed": 82
  },
  "builds": [
   {
    "ver": "1.8.8",
    "label": "WASM",
    "play": "",
    "local": "clients/resent-1.8.8-wasm/",
    "dl": ""
   }
  ]
 },
 {
  "id": "astra",
  "image": "images/astra.webp",
  "banner": "images/astra-banner.webp",
  "pop": 14,
  "title": "Astra",
  "name": "Astra Client",
  "group": "modded",
  "edition": "modded",
  "desc": "A client with a polished menu, cosmetics and PvP mods, for 1.8.8 and 1.12.2. Astra Client 2 for 1.8.8 is in the version list too.",
  "scene": {
   "sky": "#5fb4ff",
   "sky2": "#1d2f6e",
   "grass": "#56b04a",
   "dirt": "#7f5236",
   "stone": "#7c8394",
   "leaf": "#2f7d3a",
   "sun": "#e8f4ff",
   "seed": 83
  },
  "builds": [
   {
    "ver": "1.8.8",
    "label": "WASM",
    "play": "",
    "local": "clients/astra-1.8.8-wasm/",
    "dl": ""
   },
   {
    "ver": "Astra 2 · 1.8.8",
    "label": "WASM",
    "play": "",
    "local": "clients/astra2-1.8.8-wasm/",
    "dl": ""
   },
   {
    "ver": "1.8.8",
    "label": "JS",
    "play": "",
    "local": "",
    "dl": ""
   },
   {
    "ver": "1.12.2",
    "label": "",
    "play": "",
    "local": "",
    "dl": ""
   }
  ]
 },
 {
  "id": "shadow",
  "image": "images/shadow.webp",
  "banner": "images/shadow-banner.webp",
  "pop": 15,
  "title": "Shadow",
  "name": "Shadow Client",
  "group": "modded",
  "edition": "modded",
  "desc": "Shadow Client, an EaglercraftX 1.8.8 client.",
  "scene": {
   "sky": "#4a4a5e",
   "sky2": "#121218",
   "grass": "#3f7f34",
   "dirt": "#5e3f2a",
   "stone": "#5c5c66",
   "leaf": "#24572a",
   "sun": "#c8c8ff",
   "seed": 84
  },
  "builds": [
   {
    "ver": "1.8.8",
    "label": "JS",
    "play": "",
    "local": "clients/shadow-1.8.8-js/",
    "dl": ""
   }
  ]
 },
 {
  "id": "eaglerforge",
  "image": "images/eaglerforge.webp",
  "banner": "images/eaglerforge-banner.webp",
  "pop": 17,
  "title": "Eaglerforge",
  "name": "EaglerForge",
  "group": "modded",
  "edition": "modded",
  "desc": "Modded Eaglercraft. 1.8.8 has a mod loader for JavaScript mods; 1.12.2 is a Forge modpack (EaglerModpack) with JEI and more, WASM only. Pick a version on the card.",
  "scene": {
   "sky": "#f0a35d",
   "sky2": "#5b2e1a",
   "grass": "#6dab45",
   "dirt": "#86573a",
   "stone": "#857870",
   "leaf": "#3d7a2e",
   "sun": "#fff0c0",
   "seed": 86
  },
  "builds": [
   {
    "ver": "1.8.8",
    "label": "JS",
    "play": "",
    "local": "clients/eaglerforge/",
    "dl": ""
   },
   {
    "ver": "1.12.2",
    "label": "WASM",
    "play": "",
    "local": "clients/eaglerforge-1.12.2-wasm/",
    "dl": ""
   }
  ]
 },
 {
  "id": "tuff",
  "image": "images/tuff.webp",
  "banner": "images/tuff-banner.webp",
  "pop": 18,
  "title": "Tuff",
  "name": "Tuff Client",
  "group": "modded",
  "edition": "modded",
  "desc": "A 1.12.2-based Eaglercraft client from the TuffNET community.",
  "scene": {
   "sky": "#9ad36a",
   "sky2": "#2e5a1e",
   "grass": "#5aa83a",
   "dirt": "#8a5a34",
   "stone": "#8a8f98",
   "leaf": "#33802a",
   "sun": "#ffffe0",
   "seed": 87
  },
  "builds": [
   {
    "ver": "1.12.2",
    "label": "WASM",
    "play": "",
    "local": "clients/tuff-1.12.2-wasm/",
    "dl": ""
   },
   {
    "ver": "1.12.2 Beta",
    "label": "WASM",
    "play": "",
    "local": "clients/tuff-beta-1.12.2-wasm/",
    "dl": ""
   },
   {
    "ver": "1.12.2",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Tuff_Client_WASM",
    "dl": "",
    "gid": "l-tuff-client-wasm"
   }
  ]
 },
 {
  "id": "reflex",
  "image": "images/reflex.webp",
  "banner": "images/reflex-banner.webp",
  "pop": 19,
  "title": "Reflex",
  "name": "Reflex Client",
  "group": "modded",
  "edition": "modded",
  "desc": "An EaglercraftX 1.8.8 PvP client.",
  "scene": {
   "sky": "#ff6b6b",
   "sky2": "#3a0d14",
   "grass": "#4f9a3a",
   "dirt": "#7a4a30",
   "stone": "#6e6670",
   "leaf": "#2c6d27",
   "sun": "#ffe0d0",
   "seed": 88
  },
  "builds": [
   {
    "ver": "1.8.8",
    "label": "WASM",
    "play": "",
    "local": "clients/reflex-1.8.8-wasm/",
    "dl": ""
   }
  ]
 },
 {
  "id": "pixel",
  "image": "images/pixel.svg",
  "banner": "images/pixel-banner.svg",
  "pop": 20,
  "title": "Pixel",
  "name": "Pixel Client",
  "group": "modded",
  "edition": "modded",
  "desc": "An Eaglercraft 1.12.2 client.",
  "scene": {
   "sky": "#7d32e5",
   "sky2": "#12062a",
   "grass": "#4f9a3a",
   "dirt": "#7a4a30",
   "stone": "#6e6670",
   "leaf": "#2c6d27",
   "sun": "#e6d6ff",
   "seed": 89
  },
  "builds": [
   {
    "ver": "1.12.2",
    "label": "WASM",
    "play": "",
    "local": "clients/pixel-1.12.2-wasm/",
    "dl": ""
   },
   {
    "ver": "1.8.8",
    "label": "JS",
    "play": "",
    "local": "games/lista/PixelClient%201.8.8%20JS",
    "dl": "",
    "gid": "l-pixelclient-1-8-8-js"
   }
  ]
 },
 {
  "id": "eb",
  "image": "images/eb.webp",
  "banner": "images/eb-banner.webp",
  "pop": 21,
  "title": "EB",
  "name": "EB Client",
  "group": "modded",
  "edition": "modded",
  "desc": "An Eaglercraft client for Minecraft 1.14.4 and 1.8.8.",
  "scene": {
   "sky": "#5fb4ff",
   "sky2": "#123a66",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#7a7f88",
   "leaf": "#2c6d27",
   "sun": "#fff4c8",
   "seed": 90
  },
  "builds": [
   {
    "ver": "1.14.4",
    "label": "WASM",
    "play": "",
    "local": "clients/eb-1.14.4-wasm/",
    "dl": ""
   },
   {
    "ver": "1.8.8",
    "label": "WASM",
    "play": "",
    "local": "clients/eb-1.8.8-wasm/",
    "dl": ""
   },
   {
    "ver": "1.8.8",
    "label": "JS",
    "play": "",
    "local": "games/lista/EB%20Client%20Nextgen%20CU4",
    "dl": "",
    "gid": "l-eb-client-nextgen-cu4"
   }
  ]
 },
 {
  "id": "modern",
  "image": "images/modern.webp",
  "banner": "images/modern-banner.webp",
  "pop": 22,
  "title": "Modern",
  "name": "Modern Client",
  "group": "modded",
  "edition": "modded",
  "desc": "An Eaglercraft 1.12.2 client. Needs a recent Chrome or Edge.",
  "scene": {
   "sky": "#6ad1e3",
   "sky2": "#0f4a5a",
   "grass": "#52a83a",
   "dirt": "#7a4a30",
   "stone": "#7a8088",
   "leaf": "#2c6d27",
   "sun": "#f4fff8",
   "seed": 91
  },
  "builds": [
   {
    "ver": "1.12.2",
    "label": "WASM",
    "play": "",
    "local": "clients/modern-1.12.2-wasm/",
    "dl": ""
   }
  ]
 },
 {
  "id": "solix",
  "image": "images/solix.webp",
  "banner": "images/solix-banner.webp",
  "pop": 23,
  "title": "Solix",
  "name": "SolixClient",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "desc": "An Eaglercraft 1.14.4 client (v0.3 beta), made for SolixiteMC.",
  "scene": {
   "sky": "#d2ae62",
   "sky2": "#1a1712",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#6e6a66",
   "leaf": "#2c6d27",
   "sun": "#fff1cf",
   "seed": 92
  },
  "builds": [
   {
    "ver": "1.14.4",
    "label": "WASM",
    "play": "",
    "local": "clients/solix-1.14.4-wasm/",
    "dl": ""
   }
  ]
 },
 {
  "id": "updraft",
  "image": "images/updraft.webp",
  "banner": "images/updraft-banner.webp",
  "pop": 25,
  "title": "Updraft",
  "name": "Updraft Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "An Eaglercraft 1.14.4 client by UpdraftStudios (beta).",
  "credit": "UpdraftStudios",
  "scene": {
   "sky": "#3ee8a0",
   "sky2": "#0c2a24",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#6e7a76",
   "leaf": "#2c6d27",
   "sun": "#f4ff9a",
   "seed": 93
  },
  "builds": [
   {
    "ver": "1.14.4",
    "label": "WASM",
    "play": "",
    "local": "clients/updraft-1.14.4-wasm/",
    "dl": ""
   }
  ]
 },
 {
  "id": "aero",
  "image": "images/aero.webp",
  "banner": "images/aero-banner.webp",
  "pop": 26,
  "title": "Aero",
  "name": "Aero Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "A clean Eaglercraft 1.12.2 client (v1.0.7).",
  "scene": {
   "sky": "#3a6cff",
   "sky2": "#05070f",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#5a6070",
   "leaf": "#2c6d27",
   "sun": "#dfe8ff",
   "seed": 94
  },
  "builds": [
   {
    "ver": "1.12.2",
    "label": "JS",
    "play": "",
    "local": "clients/aero-1.12.2/",
    "dl": ""
   },
   {
    "ver": "1.12.2",
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Aero%20Client%20JS",
    "dl": "",
    "gid": "l-aero-client-js",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_12_2_(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "aura",
  "image": "images/aura.webp",
  "banner": "images/aura-banner.webp",
  "pop": 27,
  "title": "Aura",
  "name": "Aura Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "A sleek Eaglercraft 1.12.2 client with its own modern menus.",
  "scene": {
   "sky": "#5ac8ff",
   "sky2": "#0a0c10",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#6e6a72",
   "leaf": "#2c6d27",
   "sun": "#f4f4ff",
   "seed": 95
  },
  "builds": [
   {
    "ver": "1.12.2",
    "label": "JS",
    "play": "",
    "local": "clients/aura-1.12.2/",
    "dl": ""
   }
  ]
 },
 {
  "id": "stratus",
  "image": "images/stratus.webp",
  "banner": "images/stratus-banner.webp",
  "pop": 28,
  "title": "Stratus",
  "name": "Stratus Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "An Eaglercraft 1.12.2 client with PvP, FPS, Bedwars and other setup presets.",
  "scene": {
   "sky": "#50e6dc",
   "sky2": "#041014",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#6e6a72",
   "leaf": "#2c6d27",
   "sun": "#f4f4ff",
   "seed": 96
  },
  "builds": [
   {
    "ver": "1.12.2",
    "label": "WASM",
    "play": "",
    "local": "clients/stratus-1.12.2/",
    "dl": ""
   }
  ]
 },
 {
  "id": "kozmo",
  "image": "images/kozmo.webp",
  "banner": "images/kozmo-banner.webp",
  "pop": 29,
  "title": "Kozmo",
  "name": "Kozmo Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "An Eaglercraft 1.12.2 client.",
  "scene": {
   "sky": "#aa78ff",
   "sky2": "#06040e",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#6e6a72",
   "leaf": "#2c6d27",
   "sun": "#f4f4ff",
   "seed": 97
  },
  "builds": [
   {
    "ver": "1.12.2",
    "label": "JS",
    "play": "",
    "local": "clients/kozmo-1.12.2/",
    "dl": ""
   }
  ]
 },
 {
  "id": "myven",
  "image": "images/myven.webp",
  "banner": "images/myven-banner.webp",
  "pop": 30,
  "title": "Myven",
  "name": "Myven Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "An EaglercraftX 1.8.8 PvP client with an alt manager.",
  "scene": {
   "sky": "#c8e6ff",
   "sky2": "#08101a",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#6e6a72",
   "leaf": "#2c6d27",
   "sun": "#f4f4ff",
   "seed": 98
  },
  "builds": [
   {
    "ver": "1.8.8",
    "label": "WASM",
    "play": "",
    "local": "clients/myven-1.8.8/",
    "dl": ""
   },
   {
    "ver": "1.8.8",
    "label": "WASM 2",
    "play": "",
    "local": "games/lista/Myven-Client-WASM",
    "dl": "",
    "gid": "l-myven-client-wasm"
   }
  ]
 },
 {
  "id": "precision",
  "image": "images/precision.webp",
  "banner": "images/precision-banner.webp",
  "pop": 31,
  "title": "Precision",
  "name": "Precision Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "An EaglercraftX 1.8.8 client (1.0.0). Takes your launcher username; set its skin inside the game.",
  "scene": {
   "sky": "#ff5050",
   "sky2": "#0a0405",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#6e6a72",
   "leaf": "#2c6d27",
   "sun": "#f4f4ff",
   "seed": 99
  },
  "builds": [
   {
    "ver": "1.8.8",
    "label": "WASM",
    "play": "",
    "local": "clients/precision-1.8.8/",
    "dl": ""
   },
   {
    "ver": "1.8.8",
    "label": "JS",
    "play": "",
    "local": "games/lista/Precision",
    "dl": "",
    "gid": "l-precision"
   }
  ]
 },
 {
  "id": "huzzium",
  "image": "images/huzzium.webp",
  "banner": "images/huzzium-banner.webp",
  "pop": 32,
  "title": "Huzzium",
  "name": "Huzzium Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "An EaglercraftX 1.8.8 client with PBR shaders.",
  "scene": {
   "sky": "#ffc83c",
   "sky2": "#0c0903",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#6e6a72",
   "leaf": "#2c6d27",
   "sun": "#f4f4ff",
   "seed": 100
  },
  "builds": [
   {
    "ver": "1.8.8",
    "label": "WASM",
    "play": "",
    "local": "clients/huzzium-1.8.8/",
    "dl": ""
   },
   {
    "ver": "1.8.8",
    "label": "JS",
    "play": "",
    "local": "games/lista/Huzzium-Client",
    "dl": "",
    "gid": "l-huzzium-client"
   }
  ]
 },
 {
  "id": "eclipse",
  "image": "images/eclipse.webp",
  "banner": "images/eclipse-banner.webp",
  "pop": 33,
  "title": "Eclipse",
  "name": "Eclipse Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "Eclipse PvP Edition, an EaglercraftX 1.8.8 PvP client.",
  "scene": {
   "sky": "#a070e0",
   "sky2": "#180828",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#6e6a72",
   "leaf": "#2c6d27",
   "sun": "#f4f4ff",
   "seed": 101
  },
  "builds": [
   {
    "ver": "1.8.8",
    "label": "JS",
    "play": "",
    "local": "clients/eclipse-1.8.8/",
    "dl": ""
   },
   {
    "ver": "1.8.8",
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eclipse%20Client",
    "dl": "",
    "gid": "l-eclipse-client",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ]
 },
 {
  "id": "efi",
  "image": "images/efi.webp",
  "banner": "images/efi-banner.webp",
  "pop": 34,
  "title": "EFI",
  "name": "EFI Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "EFI, an EaglerForge client for 1.12.2 and 1.8.8 with its own mod manager. Pick the version on the info card.",
  "scene": {
   "sky": "#5ad08a",
   "sky2": "#06140c",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#5f6a64",
   "leaf": "#2c6d27",
   "sun": "#eaffef",
   "seed": 102
  },
  "builds": [
   {
    "ver": "1.12.2",
    "label": "JS",
    "play": "",
    "local": "clients/efi-1.12.2/",
    "dl": ""
   },
   {
    "ver": "1.8.8",
    "label": "JS",
    "play": "",
    "local": "clients/efi-1.8.8/",
    "dl": ""
   }
  ]
 },
 {
  "id": "larp",
  "image": "images/larp.webp",
  "banner": "images/larp-banner.webp",
  "pop": 35,
  "title": "Larp",
  "name": "Larp Client",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "Larp Client for 1.12.2 and 1.14.4. On 1.14.4 your launcher name carries over, but set your skin in-game.",
  "scene": {
   "sky": "#e070b8",
   "sky2": "#1a0614",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#6e6270",
   "leaf": "#2c6d27",
   "sun": "#fff0fa",
   "seed": 103
  },
  "builds": [
   {
    "ver": "1.12.2",
    "label": "WASM",
    "play": "",
    "local": "clients/larp-1.12.2/",
    "dl": ""
   },
   {
    "ver": "1.14.4",
    "label": "WASM",
    "play": "",
    "local": "clients/larp-1.14.4/",
    "dl": ""
   }
  ]
 },
 {
  "id": "shadownetwork",
  "image": "images/shadownetwork.webp",
  "banner": "images/shadownetwork-banner.webp",
  "pop": 36,
  "title": "Shadow Network",
  "name": "Shadow Network",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "Shadow Network, a 1.12.2 client with a purple night-sky menu.",
  "scene": {
   "sky": "#7a5ad8",
   "sky2": "#0a0618",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#5e5a70",
   "leaf": "#2c6d27",
   "sun": "#efe8ff",
   "seed": 104
  },
  "builds": [
   {
    "ver": "1.12.2",
    "label": "WASM",
    "play": "",
    "local": "clients/shadownetwork-1.12.2/",
    "dl": ""
   }
  ]
 },
 {
  "id": "eaglet",
  "image": "images/eaglet.webp",
  "banner": "images/eaglet-banner.webp",
  "pop": 37,
  "title": "Eaglet",
  "name": "Eaglet",
  "group": "modded",
  "edition": "modded",
  "tag": "New",
  "catalog": true,
  "desc": "Eaglet, a tiny 1.8.8 WASM build that loads fast.",
  "scene": {
   "sky": "#f0b060",
   "sky2": "#1a1006",
   "grass": "#4fa83a",
   "dirt": "#7a4a30",
   "stone": "#6e6a62",
   "leaf": "#2c6d27",
   "sun": "#fff6e0",
   "seed": 105
  },
  "builds": [
   {
    "ver": "1.8.8",
    "label": "WASM",
    "play": "",
    "local": "clients/eaglet-1.8.8/",
    "dl": ""
   },
   {
    "ver": "1.8.8",
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglet",
    "dl": "",
    "gid": "l-eaglet"
   }
  ]
 },
 {
  "id": "c-eaglercraft-1-8-8-wispcraft",
  "title": "1.8.8 Wispcraft",
  "name": "Eaglercraft 1.8.8 Wispcraft",
  "group": "vanilla",
  "edition": "wispcraft",
  "desc": "With Wispcraft, which connects to regular Java servers through a proxy.",
  "scene": {
   "sky": "#3a2a5a",
   "sky2": "#08060f",
   "grass": "#d8d49a",
   "dirt": "#b8b47a",
   "stone": "#4a3a6a",
   "leaf": "#7a4ab0",
   "sun": "#e8d8ff",
   "seed": 205
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/wispcraft-Eaglercraft%201.8.8%20",
    "dl": "",
    "gid": "l-wispcraft-eaglercraft-1-8-8",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 38
 },
 {
  "id": "c-eaglercraftl-1-9",
  "title": "EaglercraftL 1.9",
  "name": "EaglercraftL 1.9",
  "group": "vanilla",
  "desc": "Minecraft Java 1.9, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 229
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eaglercraftx-194",
    "dl": "",
    "gid": "l-eaglercraftx-194"
   }
  ],
  "pop": 39
 },
 {
  "id": "c-eaglercraftx-1-8",
  "title": "EaglercraftX 1.8",
  "name": "EaglercraftX 1.8",
  "group": "vanilla",
  "desc": "Minecraft Java 1.8, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 230
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/EaglercraftX_1.8_WASM-GC",
    "dl": "",
    "gid": "l-eaglercraftx-1-8-wasm-gc"
   }
  ],
  "pop": 40
 },
 {
  "id": "c-eaglercraftx-1-8-wispcraft",
  "title": "EaglercraftX 1.8 Wispcraft",
  "name": "EaglercraftX 1.8 Wispcraft",
  "group": "vanilla",
  "edition": "wispcraft",
  "desc": "With Wispcraft, which connects to regular Java servers through a proxy.",
  "scene": {
   "sky": "#3a2a5a",
   "sky2": "#08060f",
   "grass": "#d8d49a",
   "dirt": "#b8b47a",
   "stone": "#4a3a6a",
   "leaf": "#7a4ab0",
   "sun": "#e8d8ff",
   "seed": 231
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/wispcraft-EaglercraftX_1.8_WASM-GC",
    "dl": "",
    "gid": "l-wispcraft-eaglercraftx-1-8-wasm-gc"
   }
  ],
  "pop": 41
 },
 {
  "id": "c-koneclient-1-8-8",
  "title": "Koneclient 1.8.8",
  "name": "Koneclient 1.8.8",
  "group": "modded",
  "edition": "modded",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 235
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Koneclient-1.8.8",
    "dl": "",
    "gid": "l-koneclient-1-8-8",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_VirtualFilesystem_(?:worlds)?$"
    }
   }
  ],
  "pop": 42
 },
 {
  "id": "c-eaglercraft-26-1-2-novix",
  "title": "26.1.2 Novix",
  "name": "Eaglercraft 26.1.2 Novix",
  "group": "modded",
  "edition": "modded",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 214
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eaglercraft-26.1.2-WASM_Novix",
    "dl": "",
    "gid": "l-eaglercraft-26-1-2-wasm-novix"
   }
  ],
  "pop": 43
 },
 {
  "id": "c-eaglercraft-26-2-wispcraft",
  "title": "26.2 Wispcraft",
  "name": "Eaglercraft 26.2 Wispcraft",
  "group": "vanilla",
  "edition": "wispcraft",
  "desc": "With Wispcraft, which connects to regular Java servers through a proxy.",
  "scene": {
   "sky": "#3a2a5a",
   "sky2": "#08060f",
   "grass": "#d8d49a",
   "dirt": "#b8b47a",
   "stone": "#4a3a6a",
   "leaf": "#7a4ab0",
   "sun": "#e8d8ff",
   "seed": 215
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eaglercraft-26.2-wispcraft",
    "dl": "",
    "gid": "l-eaglercraft-26-2-wispcraft"
   }
  ],
  "pop": 44
 },
 {
  "id": "c-eaglercraft-26-3-zeus",
  "title": "26.3 Zeus",
  "name": "Eaglercraft 26.3 Zeus",
  "group": "vanilla",
  "desc": "Minecraft Java 26.3, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 216
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eaglercraft-26.3",
    "dl": "",
    "gid": "l-eaglercraft-26-3"
   }
  ],
  "pop": 45
 },
 {
  "id": "c-novix-26-1-2",
  "title": "Novix 26.1.2",
  "name": "Novix 26.1.2",
  "group": "modded",
  "edition": "modded",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 241
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Novix_26.1.2",
    "dl": "",
    "gid": "l-novix-26-1-2"
   }
  ],
  "pop": 46
 },
 {
  "id": "c-eaglercraft-1-12",
  "title": "1.12",
  "name": "Eaglercraft 1.12",
  "group": "vanilla",
  "desc": "Minecraft Java 1.12, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 207
  },
  "builds": [
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_1.12_Javascript",
    "dl": "",
    "gid": "l-eaglercraft-1-12-javascript",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_12_2_(?:worlds)?$"
    }
   },
   {
    "label": "JS 2",
    "play": "",
    "local": "games/lista/Eaglercraft-1.12",
    "dl": "",
    "gid": "l-eaglercraft-1-12"
   }
  ],
  "pop": 47
 },
 {
  "id": "c-eaglercraft-1-12-wispcraft",
  "title": "1.12 Wispcraft",
  "name": "Eaglercraft 1.12 Wispcraft",
  "group": "vanilla",
  "edition": "wispcraft",
  "desc": "With Wispcraft, which connects to regular Java servers through a proxy.",
  "scene": {
   "sky": "#3a2a5a",
   "sky2": "#08060f",
   "grass": "#d8d49a",
   "dirt": "#b8b47a",
   "stone": "#4a3a6a",
   "leaf": "#7a4ab0",
   "sun": "#e8d8ff",
   "seed": 208
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/wispcraft-Eaglercraft-1.12",
    "dl": "",
    "gid": "l-wispcraft-eaglercraft-1-12"
   }
  ],
  "pop": 48
 },
 {
  "id": "c-eaglercraft-1-12-2-wispcraft",
  "title": "1.12.2 Wispcraft",
  "name": "Eaglercraft 1.12.2 Wispcraft",
  "group": "vanilla",
  "edition": "wispcraft",
  "desc": "With Wispcraft, which connects to regular Java servers through a proxy.",
  "scene": {
   "sky": "#3a2a5a",
   "sky2": "#08060f",
   "grass": "#d8d49a",
   "dirt": "#b8b47a",
   "stone": "#4a3a6a",
   "leaf": "#7a4ab0",
   "sun": "#e8d8ff",
   "seed": 209
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/wispcraft-Eaglercraft_1.12.2-WASM-GC",
    "dl": "",
    "gid": "l-wispcraft-eaglercraft-1-12-2-wasm-gc"
   }
  ],
  "pop": 49
 },
 {
  "id": "c-eaglercraft-modpack-1-12-2",
  "title": "Modpack 1.12.2",
  "name": "Eaglercraft Modpack 1.12.2",
  "group": "vanilla",
  "desc": "Minecraft Java 1.12.2, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 226
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-Modpack-1.12.2-WASM-GC",
    "dl": "",
    "gid": "l-eaglercraft-modpack-1-12-2-wasm-gc"
   }
  ],
  "pop": 50
 },
 {
  "id": "c-eaglercraft-1-21-11-wispcraft",
  "title": "1.21.11 Wispcraft",
  "name": "Eaglercraft 1.21.11 Wispcraft",
  "group": "vanilla",
  "edition": "wispcraft",
  "desc": "With Wispcraft, which connects to regular Java servers through a proxy.",
  "scene": {
   "sky": "#3a2a5a",
   "sky2": "#08060f",
   "grass": "#d8d49a",
   "dirt": "#b8b47a",
   "stone": "#4a3a6a",
   "leaf": "#7a4ab0",
   "sun": "#e8d8ff",
   "seed": 212
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/wispcraft-Eaglercraft-1.21.11-JS",
    "dl": "",
    "gid": "l-wispcraft-eaglercraft-1-21-11-js",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 51
 },
 {
  "id": "c-eaglercraft-1-17",
  "title": "1.17",
  "name": "Eaglercraft 1.17",
  "group": "vanilla",
  "image": "images/1-16-5.webp",
  "desc": "Minecraft Java 1.17, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 211
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eaglercraft-1.17-wasm_gc",
    "dl": "",
    "gid": "l-eaglercraft-1-17-wasm-gc"
   }
  ],
  "pop": 52
 },
 {
  "id": "c-eaglercraft-1-5-2-service-pack-2",
  "title": "1.5.2 Service Pack 2",
  "name": "Eaglercraft 1.5.2 Service Pack 2",
  "group": "vanilla",
  "desc": "Minecraft Java 1.5.2, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 202
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-1.5.2-Service-Pack-2",
    "dl": "",
    "gid": "l-eaglercraft-1-5-2-service-pack-2",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ],
  "pop": 53
 },
 {
  "id": "c-eaglercraft-1-0-forge",
  "title": "1.0 Forge",
  "name": "Eaglercraft 1.0 Forge",
  "group": "vanilla",
  "desc": "Minecraft Java 1.0, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 200
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/eaglercraft-forge-1.0-wasm",
    "dl": "",
    "gid": "l-eaglercraft-forge-1-0-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/eaglercraft-forge-1.0-js",
    "dl": "",
    "gid": "l-eaglercraft-forge-1-0-js"
   }
  ],
  "pop": 54
 },
 {
  "id": "c-eaglercraft-1-0-0",
  "title": "1.0.0",
  "name": "Eaglercraft 1.0.0",
  "group": "vanilla",
  "desc": "Minecraft Java 1.0.0, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 201
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_1_0_0",
    "dl": "",
    "gid": "l-eaglercraft-1-0-0",
    "nuvem": {
     "bancos": "^_dev_arlenh7_eaglercraft_internal_PlatformFilesystem_1(?:worlds)?$"
    }
   }
  ],
  "pop": 55
 },
 {
  "id": "c-eaglercraft-1-6-4-forge",
  "title": "1.6.4 Forge",
  "name": "Eaglercraft 1.6.4 Forge",
  "group": "vanilla",
  "desc": "Minecraft Java 1.6.4, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 203
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-1.6.4-Forge-WASM",
    "dl": "",
    "gid": "l-eaglercraft-1-6-4-forge-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-1.6.4-Forge",
    "dl": "",
    "gid": "l-eaglercraft-1-6-4-forge"
   }
  ],
  "pop": 56
 },
 {
  "id": "c-eaglercraft-1-7",
  "title": "1.7",
  "name": "Eaglercraft 1.7",
  "group": "vanilla",
  "image": "images/1-8-8.webp",
  "desc": "Minecraft Java 1.7, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 204
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-1.7-wasm",
    "dl": "",
    "gid": "l-eaglercraft-1-7-wasm"
   }
  ],
  "pop": 57
 },
 {
  "id": "c-eaglercraft-1-11-2",
  "title": "1.11.2",
  "name": "Eaglercraft 1.11.2",
  "group": "vanilla",
  "image": "images/1-12-2.webp",
  "desc": "Minecraft Java 1.11.2, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 206
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-1.11.2",
    "dl": "",
    "gid": "l-eaglercraft-1-11-2",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 58
 },
 {
  "id": "c-eaglercraft-1-14-4-u1",
  "title": "1.14.4 U1",
  "name": "Eaglercraft 1.14.4 U1",
  "group": "vanilla",
  "desc": "Minecraft Java 1.14.4, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 210
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_1.14.4_WASM-GC_U1",
    "dl": "",
    "gid": "l-eaglercraft-1-14-4-wasm-gc-u1"
   }
  ],
  "pop": 59
 },
 {
  "id": "c-eaglercraft-4k",
  "title": "4k",
  "name": "Eaglercraft 4k",
  "group": "vanilla",
  "edition": "special",
  "desc": "Something different in the blocky style: try it out.",
  "scene": {
   "sky": "#f8b8d0",
   "sky2": "#7a3a6a",
   "grass": "#7ab84a",
   "dirt": "#7a4a3a",
   "stone": "#8a7a88",
   "leaf": "#f08ab0",
   "sun": "#fff0f6",
   "seed": 213
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-4k-JS",
    "dl": "",
    "gid": "l-eaglercraft-4k-js"
   }
  ],
  "pop": 60
 },
 {
  "id": "c-eaglercraft-alpha-1-1-2-01",
  "title": "Alpha 1.1.2_01",
  "name": "Eaglercraft Alpha 1.1.2_01",
  "group": "vanilla",
  "desc": "Minecraft Alpha (2010): survival, redstone and, from Alpha 1.2, the Nether.",
  "scene": {
   "sky": "#f5c77a",
   "sky2": "#b0602a",
   "grass": "#e0c080",
   "dirt": "#c89a5a",
   "stone": "#a07a50",
   "leaf": "#6a8a3a",
   "sun": "#fff2b0",
   "seed": 217
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_Alpha_1.1.2_01",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-1-2-01",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_0_30_(?:worlds)?$"
    }
   }
  ],
  "pop": 61
 },
 {
  "id": "c-eaglercraft-beta-1-1-02",
  "title": "Beta 1.1_02",
  "name": "Eaglercraft Beta 1.1_02",
  "group": "vanilla",
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 218
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta_1.1_02-JAVS",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-1-02-javs",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_Beta_1(?:worlds)?$"
    }
   }
  ],
  "pop": 62
 },
 {
  "id": "c-eaglercraft-beta-1-2-02",
  "title": "Beta 1.2_02",
  "name": "Eaglercraft Beta 1.2_02",
  "group": "vanilla",
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 219
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta-1.2_02",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-2-02",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_0_30_(?:worlds_b12_02)?$"
    }
   }
  ],
  "pop": 63
 },
 {
  "id": "c-eaglercraft-beta-1-4",
  "title": "Beta 1.4",
  "name": "Eaglercraft Beta 1.4",
  "group": "vanilla",
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 220
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%20Beta%201.4",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-4",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_Beta_1(?:worlds)?$"
    }
   }
  ],
  "pop": 64
 },
 {
  "id": "c-eaglercraft-beta-1-4-01",
  "title": "Beta 1.4_01",
  "name": "Eaglercraft Beta 1.4_01",
  "group": "vanilla",
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 221
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta_1.4_01",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-4-01",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_Beta_1(?:worlds)?$"
    }
   }
  ],
  "pop": 65
 },
 {
  "id": "c-eaglercraft-beta-1-5-01",
  "title": "Beta 1.5_01",
  "name": "Eaglercraft Beta 1.5_01",
  "group": "vanilla",
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 222
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%20Beta%201.5_01",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-5-01"
   }
  ],
  "pop": 66
 },
 {
  "id": "c-eaglercraft-beta-1-6-test-build-3",
  "title": "Beta 1.6 Test Build 3",
  "name": "Eaglercraft Beta 1.6 Test Build 3",
  "group": "vanilla",
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 223
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft%20beta%201.6-tb3-wasm",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-6-tb3-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft%20beta%201.6-tb3",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-6-tb3"
   }
  ],
  "pop": 67
 },
 {
  "id": "c-eaglercraft-infdev",
  "title": "Infdev",
  "name": "Eaglercraft Infdev",
  "group": "vanilla",
  "desc": "The Indev and Infdev era (2010): crafting, mobs and bigger worlds arrive.",
  "scene": {
   "sky": "#8ad0a0",
   "sky2": "#1f5a3a",
   "grass": "#3f8a2a",
   "dirt": "#6a4228",
   "stone": "#6a6f6a",
   "leaf": "#2a5f20",
   "sun": "#f4ffd8",
   "seed": 224
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/infdev-wasm-gc",
    "dl": "",
    "gid": "l-infdev-wasm-gc"
   }
  ],
  "pop": 68
 },
 {
  "id": "c-eaglercraft-mobile",
  "title": "Mobile",
  "name": "Eaglercraft Mobile",
  "group": "vanilla",
  "edition": "special",
  "desc": "Something different in the blocky style: try it out.",
  "scene": {
   "sky": "#f8b8d0",
   "sky2": "#7a3a6a",
   "grass": "#7ab84a",
   "dirt": "#7a4a3a",
   "stone": "#8a7a88",
   "leaf": "#f08ab0",
   "sun": "#fff0f6",
   "seed": 225
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%20Mobile",
    "dl": "",
    "gid": "l-eaglercraft-mobile"
   }
  ],
  "pop": 69
 },
 {
  "id": "c-eaglercraft-scratch",
  "title": "Scratch",
  "name": "Eaglercraft Scratch",
  "group": "vanilla",
  "edition": "special",
  "desc": "Something different in the blocky style: try it out.",
  "scene": {
   "sky": "#f8b8d0",
   "sky2": "#7a3a6a",
   "grass": "#7ab84a",
   "dirt": "#7a4a3a",
   "stone": "#8a7a88",
   "leaf": "#f08ab0",
   "sun": "#fff0f6",
   "seed": 227
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%20Scratch",
    "dl": "",
    "gid": "l-eaglercraft-scratch"
   }
  ],
  "pop": 70
 },
 {
  "id": "c-eaglercraft-scratch-2",
  "title": "Scratch 2",
  "name": "Eaglercraft Scratch 2",
  "group": "vanilla",
  "edition": "special",
  "desc": "Something different in the blocky style: try it out.",
  "scene": {
   "sky": "#f8b8d0",
   "sky2": "#7a3a6a",
   "grass": "#7ab84a",
   "dirt": "#7a4a3a",
   "stone": "#8a7a88",
   "leaf": "#f08ab0",
   "sun": "#fff0f6",
   "seed": 228
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-Scratch",
    "dl": "",
    "gid": "l-eaglercraft-scratch-2"
   }
  ],
  "pop": 71
 },
 {
  "id": "c-eaglercraftz",
  "title": "EaglercraftZ",
  "name": "EaglercraftZ",
  "group": "modded",
  "edition": "modded",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 232
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/EaglercraftZ",
    "dl": "",
    "gid": "l-eaglercraftz",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 72
 },
 {
  "id": "c-eaglet-normal-textures",
  "title": "Eaglet (normal textures)",
  "name": "Eaglet (normal textures)",
  "group": "vanilla",
  "edition": "special",
  "desc": "Something different in the blocky style: try it out.",
  "scene": {
   "sky": "#f8b8d0",
   "sky2": "#7a3a6a",
   "grass": "#7ab84a",
   "dirt": "#7a4a3a",
   "stone": "#8a7a88",
   "leaf": "#f08ab0",
   "sun": "#fff0f6",
   "seed": 233
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/EagletWithNormalResources",
    "dl": "",
    "gid": "l-eagletwithnormalresources"
   }
  ],
  "pop": 73
 },
 {
  "id": "c-eaglymc",
  "title": "EaglyMC",
  "name": "EaglyMC",
  "group": "modded",
  "edition": "modded",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 234
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/EaglyMC",
    "dl": "",
    "gid": "l-eaglymc"
   }
  ],
  "pop": 74
 },
 {
  "id": "c-mega-client",
  "title": "Mega Client",
  "name": "Mega Client",
  "group": "modded",
  "edition": "modded",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 236
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Mega%20Client-JS",
    "dl": "",
    "gid": "l-mega-client-js",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ],
  "pop": 75
 },
 {
  "id": "c-minecraft-4k",
  "title": "Minecraft 4k",
  "name": "Minecraft 4k",
  "group": "vanilla",
  "edition": "special",
  "desc": "Something different in the blocky style: try it out.",
  "scene": {
   "sky": "#f8b8d0",
   "sky2": "#7a3a6a",
   "grass": "#7ab84a",
   "dirt": "#7a4a3a",
   "stone": "#8a7a88",
   "leaf": "#f08ab0",
   "sun": "#fff0f6",
   "seed": 237
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/mc4k",
    "dl": "",
    "gid": "l-mc4k"
   }
  ],
  "pop": 76
 },
 {
  "id": "c-minecraft-pocket-edition",
  "title": "Minecraft Pocket Edition",
  "name": "Minecraft Pocket Edition",
  "group": "vanilla",
  "edition": "special",
  "desc": "Something different in the blocky style: try it out.",
  "scene": {
   "sky": "#f8b8d0",
   "sky2": "#7a3a6a",
   "grass": "#7ab84a",
   "dirt": "#7a4a3a",
   "stone": "#8a7a88",
   "leaf": "#f08ab0",
   "sun": "#fff0f6",
   "seed": 238
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Minecraft%20Pocket%20Edition",
    "dl": "",
    "gid": "l-minecraft-pocket-edition"
   }
  ],
  "pop": 77
 },
 {
  "id": "c-minicraft",
  "title": "Minicraft",
  "name": "Minicraft",
  "group": "vanilla",
  "edition": "special",
  "desc": "Something different in the blocky style: try it out.",
  "scene": {
   "sky": "#f8b8d0",
   "sky2": "#7a3a6a",
   "grass": "#7ab84a",
   "dirt": "#7a4a3a",
   "stone": "#8a7a88",
   "leaf": "#f08ab0",
   "sun": "#fff0f6",
   "seed": 239
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Minicraft",
    "dl": "",
    "gid": "l-minicraft"
   }
  ],
  "pop": 78
 },
 {
  "id": "c-n0va-client",
  "title": "N0VA Client",
  "name": "N0VA Client",
  "group": "modded",
  "edition": "modded",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 240
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/N0VA%20CLIENT",
    "dl": "",
    "gid": "l-n0va-client",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ],
  "pop": 79
 },
 {
  "id": "c-prism-client",
  "title": "Prism Client",
  "name": "Prism Client",
  "group": "modded",
  "edition": "modded",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 242
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Prism-Client",
    "dl": "",
    "gid": "l-prism-client",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 80
 },
 {
  "id": "c-water-client",
  "title": "Water Client",
  "name": "Water Client",
  "group": "modded",
  "edition": "modded",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 243
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Water%20Client",
    "dl": "",
    "gid": "l-water-client",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ],
  "pop": 81
 }
];
