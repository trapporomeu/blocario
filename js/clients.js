/* ============================================================
   VERSION LIST, made by scripts/gerar-versoes.mjs from games/jogos.js and games/lista.js.
   Don't edit by hand: add the game file to games/lista/ and run  npm run lista
   Fields (same as FeatherLauncher's list): id, title, name, group, edition, image, pop, tag, desc,
   scene (background art colours), builds [{label "WASM" | "JS" | "", local (path to the game page),
   gid (our game id: cloud backups and play stats), nuvem (which browser databases hold the worlds)}]
   ============================================================ */
window.GROUPS = [
  {id:"vanilla", title:"Versions", blurb:"Every Minecraft version, from the newest update back to Pre-Classic."},
  {id:"modded", title:"Clients", blurb:"Clients made by the community on top of Eaglercraft."}
];
window.EDITIONS = [
  {id:"java", name:"Java"},
  {id:"modded", name:"Clients", heading:"Community clients", intro:"Clients made by the community on top of Eaglercraft, with their own menus and mods."},
  {id:"wispcraft", name:"Wispcraft", heading:"Wispcraft builds", intro:"These builds connect to regular Java Edition servers through a proxy. Signing in with a Microsoft account happens inside the game."},
  {id:"special", name:"Special", heading:"Something different", intro:"Games in the blocky style that aren't a regular Minecraft version."}
];
window.L_isoHref = function (b) { return b.local; };
window.VERSIONS = [
 {
  "id": "eaglercraft-26-4",
  "title": "26.4",
  "name": "Eaglercraft 26.4",
  "group": "vanilla",
  "image": "images/26-4.webp",
  "tag": "Newest",
  "desc": "The newest Eaglercraft update, with the latest blocks, mobs and biomes, right in your browser. Use a recent Chrome, Edge or Firefox.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 7
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/26.4/index.html",
    "dl": "",
    "gid": "26-4",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_worlds$"
    }
   }
  ],
  "pop": 1
 },
 {
  "id": "eaglercraft-26-3",
  "title": "26.3",
  "name": "Eaglercraft 26.3",
  "group": "vanilla",
  "image": "images/26-3.webp",
  "tag": "New",
  "desc": "The previous big Eaglercraft update, with recent blocks, mobs and biomes on top of the classics.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 8
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/26.3/index.html",
    "dl": "",
    "gid": "26-3",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_worlds$"
    }
   }
  ],
  "pop": 2
 },
 {
  "id": "eaglercraft-1-8-8",
  "title": "1.8.8",
  "name": "Eaglercraft 1.8.8",
  "group": "vanilla",
  "image": "images/1-8-8.webp",
  "desc": "Minecraft Java 1.8.8, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 24
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%201.8.8%20.html",
    "dl": "",
    "gid": "l-eaglercraft-1-8-8",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 3
 },
 {
  "id": "eaglercraft-1-8-8-wispcraft",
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
   "seed": 25
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/wispcraft-Eaglercraft%201.8.8%20.html",
    "dl": "",
    "gid": "l-wispcraft-eaglercraft-1-8-8",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 4
 },
 {
  "id": "eaglercraftl-1-9",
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
   "seed": 98
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eaglercraftx-194.html",
    "dl": "",
    "gid": "l-eaglercraftx-194"
   }
  ],
  "pop": 5
 },
 {
  "id": "eaglercraftx-1-8",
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
   "seed": 99
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/EaglercraftX_1.8_WASM-GC.html",
    "dl": "",
    "gid": "l-eaglercraftx-1-8-wasm-gc"
   }
  ],
  "pop": 6
 },
 {
  "id": "eaglercraftx-1-8-wispcraft",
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
   "seed": 100
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/wispcraft-EaglercraftX_1.8_WASM-GC.html",
    "dl": "",
    "gid": "l-wispcraft-eaglercraftx-1-8-wasm-gc"
   }
  ],
  "pop": 7
 },
 {
  "id": "koneclient-1-8-8",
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
   "seed": 108
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Koneclient-1.8.8.html",
    "dl": "",
    "gid": "l-koneclient-1-8-8",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_VirtualFilesystem_(?:worlds)?$"
    }
   }
  ],
  "pop": 8
 },
 {
  "id": "pixelclient-1-8-8",
  "title": "PixelClient 1.8.8",
  "name": "PixelClient 1.8.8",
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
   "seed": 116
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/PixelClient%201.8.8%20JS.html",
    "dl": "",
    "gid": "l-pixelclient-1-8-8-js"
   }
  ],
  "pop": 9
 },
 {
  "id": "eaglercraft-26-1-2-novix",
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
   "seed": 43
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eaglercraft-26.1.2-WASM_Novix.html",
    "dl": "",
    "gid": "l-eaglercraft-26-1-2-wasm-novix"
   }
  ],
  "pop": 10
 },
 {
  "id": "eaglercraft-26-2",
  "title": "26.2",
  "name": "Eaglercraft 26.2",
  "group": "vanilla",
  "image": "images/26-2.webp",
  "tag": "New",
  "desc": "Minecraft Java 26.2, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 44
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eaglercraft-26.2.html",
    "dl": "",
    "gid": "l-eaglercraft-26-2"
   }
  ],
  "pop": 11
 },
 {
  "id": "eaglercraft-26-2-wispcraft",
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
   "seed": 45
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eaglercraft-26.2-wispcraft.html",
    "dl": "",
    "gid": "l-eaglercraft-26-2-wispcraft"
   }
  ],
  "pop": 12
 },
 {
  "id": "eaglercraft-26-3-zeus",
  "title": "26.3 Zeus",
  "name": "Eaglercraft 26.3 Zeus",
  "group": "vanilla",
  "tag": "New",
  "desc": "Minecraft Java 26.3, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 46
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eaglercraft-26.3.html",
    "dl": "",
    "gid": "l-eaglercraft-26-3"
   }
  ],
  "pop": 13
 },
 {
  "id": "novix-26-1-2",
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
   "seed": 115
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Novix_26.1.2.html",
    "dl": "",
    "gid": "l-novix-26-1-2"
   }
  ],
  "pop": 14
 },
 {
  "id": "eaglercraft-1-12",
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
   "seed": 28
  },
  "builds": [
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_1.12_Javascript.html",
    "dl": "",
    "gid": "l-eaglercraft-1-12-javascript",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_12_2_(?:worlds)?$"
    }
   },
   {
    "label": "JS (other)",
    "play": "",
    "local": "games/lista/Eaglercraft-1.12.html",
    "dl": "",
    "gid": "l-eaglercraft-1-12"
   }
  ],
  "pop": 15
 },
 {
  "id": "eaglercraft-1-12-wispcraft",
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
   "seed": 29
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/wispcraft-Eaglercraft-1.12.html",
    "dl": "",
    "gid": "l-wispcraft-eaglercraft-1-12"
   }
  ],
  "pop": 16
 },
 {
  "id": "eaglercraft-1-12-2",
  "title": "1.12.2",
  "name": "Eaglercraft 1.12.2",
  "group": "vanilla",
  "image": "images/1-12-2.webp",
  "desc": "Minecraft Java 1.12.2, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 30
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_1.12.2-WASM-GC.html",
    "dl": "",
    "gid": "l-eaglercraft-1-12-2-wasm-gc"
   }
  ],
  "pop": 17
 },
 {
  "id": "eaglercraft-1-12-2-wispcraft",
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
   "seed": 31
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/wispcraft-Eaglercraft_1.12.2-WASM-GC.html",
    "dl": "",
    "gid": "l-wispcraft-eaglercraft-1-12-2-wasm-gc"
   }
  ],
  "pop": 18
 },
 {
  "id": "eaglercraft-modpack-1-12-2",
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
   "seed": 90
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-Modpack-1.12.2-WASM-GC.html",
    "dl": "",
    "gid": "l-eaglercraft-modpack-1-12-2-wasm-gc"
   }
  ],
  "pop": 19
 },
 {
  "id": "eaglercraft-1-20-6",
  "title": "1.20.6",
  "name": "Eaglercraft 1.20.6",
  "group": "vanilla",
  "image": "images/1-20-6.webp",
  "desc": "Minecraft Java 1.20.6, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 39
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_1.20.6_WASM-GC.html",
    "dl": "",
    "gid": "l-eaglercraft-1-20-6-wasm-gc"
   }
  ],
  "pop": 20
 },
 {
  "id": "eaglercraft-1-21-11",
  "title": "1.21.11",
  "name": "Eaglercraft 1.21.11",
  "group": "vanilla",
  "image": "images/1-21-11.webp",
  "desc": "Minecraft Java 1.21.11, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 40
  },
  "builds": [
   {
    "label": "WASM (other)",
    "play": "",
    "local": "games/lista/Eaglercraft-1-21-11_wasm.html",
    "dl": "",
    "gid": "l-eaglercraft-1-21-11-wasm-2"
   },
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft%201.21.11%20WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-1-21-11-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-1.21.11-JS.html",
    "dl": "",
    "gid": "l-eaglercraft-1-21-11-js",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 21
 },
 {
  "id": "eaglercraft-1-21-11-wispcraft",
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
   "seed": 41
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/wispcraft-Eaglercraft-1.21.11-JS.html",
    "dl": "",
    "gid": "l-wispcraft-eaglercraft-1-21-11-js",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 22
 },
 {
  "id": "eaglercraft-1-16-5",
  "title": "1.16.5",
  "name": "Eaglercraft 1.16.5",
  "group": "vanilla",
  "image": "images/1-16-5.webp",
  "desc": "Minecraft Java 1.16.5, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 36
  },
  "builds": [
   {
    "label": "WASM-GC",
    "play": "",
    "local": "games/lista/eaglercraft-1.16.5-wasm-gc.html",
    "dl": "",
    "gid": "l-eaglercraft-1-16-5-wasm-gc"
   },
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft%201.16.5%20WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-1-16-5-wasm"
   }
  ],
  "pop": 23
 },
 {
  "id": "eaglercraft-1-17",
  "title": "1.17",
  "name": "Eaglercraft 1.17",
  "group": "vanilla",
  "desc": "Minecraft Java 1.17, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 37
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eaglercraft-1.17-wasm_gc.html",
    "dl": "",
    "gid": "l-eaglercraft-1-17-wasm-gc"
   }
  ],
  "pop": 24
 },
 {
  "id": "eaglercraft-1-5-2",
  "title": "1.5.2",
  "name": "Eaglercraft 1.5.2",
  "group": "vanilla",
  "image": "images/1-5-2.webp",
  "desc": "Minecraft Java 1.5.2, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 18
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-1.5.2-WASM-GC.html",
    "dl": "",
    "gid": "l-eaglercraft-1-5-2-wasm-gc"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-1.5.2.html",
    "dl": "",
    "gid": "l-eaglercraft-1-5-2",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ],
  "pop": 25
 },
 {
  "id": "eaglercraft-1-5-2-service-pack-2",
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
   "seed": 19
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-1.5.2-Service-Pack-2.html",
    "dl": "",
    "gid": "l-eaglercraft-1-5-2-service-pack-2",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ],
  "pop": 26
 },
 {
  "id": "aero-client",
  "title": "Aero Client",
  "name": "Aero Client",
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
   "seed": 9
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Aero%20Client%20JS.html",
    "dl": "",
    "gid": "l-aero-client-js",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_12_2_(?:worlds)?$"
    }
   }
  ],
  "pop": 27
 },
 {
  "id": "eaglercraft-1-0",
  "title": "1.0",
  "name": "Eaglercraft 1.0",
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
   "seed": 10
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-1.0-WASM-GC.html",
    "dl": "",
    "gid": "l-eaglercraft-1-0-wasm-gc"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-1.0.html",
    "dl": "",
    "gid": "l-eaglercraft-1-0"
   }
  ],
  "pop": 28
 },
 {
  "id": "eaglercraft-1-0-forge",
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
   "seed": 11
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/eaglercraft-forge-1.0-wasm.html",
    "dl": "",
    "gid": "l-eaglercraft-forge-1-0-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/eaglercraft-forge-1.0-js.html",
    "dl": "",
    "gid": "l-eaglercraft-forge-1-0-js"
   }
  ],
  "pop": 29
 },
 {
  "id": "eaglercraft-1-0-0",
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
   "seed": 12
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_1_0_0.html",
    "dl": "",
    "gid": "l-eaglercraft-1-0-0",
    "nuvem": {
     "bancos": "^_dev_arlenh7_eaglercraft_internal_PlatformFilesystem_1(?:worlds)?$"
    }
   }
  ],
  "pop": 30
 },
 {
  "id": "eaglercraft-1-1",
  "title": "1.1",
  "name": "Eaglercraft 1.1",
  "group": "vanilla",
  "desc": "Minecraft Java 1.1, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 13
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_1.1.html",
    "dl": "",
    "gid": "l-eaglercraft-1-1",
    "nuvem": {
     "bancos": "^_dev_arlenh7_eaglercraft_internal_PlatformFilesystem_1(?:worlds)?$"
    }
   }
  ],
  "pop": 31
 },
 {
  "id": "eaglercraft-1-2-3",
  "title": "1.2.3",
  "name": "Eaglercraft 1.2.3",
  "group": "vanilla",
  "desc": "Minecraft Java 1.2.3, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 14
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft_1.2.3_WASM-GC.html",
    "dl": "",
    "gid": "l-eaglercraft-1-2-3-wasm-gc"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_1.2.3_JS.html",
    "dl": "",
    "gid": "l-eaglercraft-1-2-3-js"
   }
  ],
  "pop": 32
 },
 {
  "id": "eaglercraft-1-2-5",
  "title": "1.2.5",
  "name": "Eaglercraft 1.2.5",
  "group": "vanilla",
  "desc": "Minecraft Java 1.2.5, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 15
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft_1.2.5_wasm.html",
    "dl": "",
    "gid": "l-eaglercraft-1-2-5-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_1.2.5_JS.html",
    "dl": "",
    "gid": "l-eaglercraft-1-2-5-js"
   }
  ],
  "pop": 33
 },
 {
  "id": "eaglercraft-1-3-2",
  "title": "1.3.2",
  "name": "Eaglercraft 1.3.2",
  "group": "vanilla",
  "desc": "Minecraft Java 1.3.2, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 16
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_1_3_2.html",
    "dl": "",
    "gid": "l-eaglercraft-1-3-2",
    "nuvem": {
     "bancos": "^_dev_arlenh7_eaglercraft_internal_PlatformFilesystem_1(?:worlds)?$"
    }
   }
  ],
  "pop": 34
 },
 {
  "id": "eaglercraft-1-4-7",
  "title": "1.4.7",
  "name": "Eaglercraft 1.4.7",
  "group": "vanilla",
  "desc": "Minecraft Java 1.4.7, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 17
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft_1.4.7-WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-1-4-7-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_1.4.7-JS.html",
    "dl": "",
    "gid": "l-eaglercraft-1-4-7-js"
   }
  ],
  "pop": 35
 },
 {
  "id": "eaglercraft-1-6-4",
  "title": "1.6.4",
  "name": "Eaglercraft 1.6.4",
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
   "seed": 20
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%201.6.4.html",
    "dl": "",
    "gid": "l-eaglercraft-1-6-4",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ],
  "pop": 36
 },
 {
  "id": "eaglercraft-1-6-4-forge",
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
   "seed": 21
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-1.6.4-Forge-WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-1-6-4-forge-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-1.6.4-Forge.html",
    "dl": "",
    "gid": "l-eaglercraft-1-6-4-forge"
   }
  ],
  "pop": 37
 },
 {
  "id": "eaglercraft-1-7",
  "title": "1.7",
  "name": "Eaglercraft 1.7",
  "group": "vanilla",
  "desc": "Minecraft Java 1.7, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 22
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-1.7-wasm.html",
    "dl": "",
    "gid": "l-eaglercraft-1-7-wasm"
   }
  ],
  "pop": 38
 },
 {
  "id": "eaglercraft-1-7-10",
  "title": "1.7.10",
  "name": "Eaglercraft 1.7.10",
  "group": "vanilla",
  "desc": "Minecraft Java 1.7.10, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 23
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%201.7.10-Javascript.html",
    "dl": "",
    "gid": "l-eaglercraft-1-7-10-javascript"
   }
  ],
  "pop": 39
 },
 {
  "id": "eaglercraft-1-9-4",
  "title": "1.9.4",
  "name": "Eaglercraft 1.9.4",
  "group": "vanilla",
  "desc": "Minecraft Java 1.9.4, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 26
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-1.9.4-WASM-GC.html",
    "dl": "",
    "gid": "l-eaglercraft-1-9-4-wasm-gc"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-1.9.4-JS.html",
    "dl": "",
    "gid": "l-eaglercraft-1-9-4-js"
   }
  ],
  "pop": 40
 },
 {
  "id": "eaglercraft-1-11-2",
  "title": "1.11.2",
  "name": "Eaglercraft 1.11.2",
  "group": "vanilla",
  "desc": "Minecraft Java 1.11.2, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 27
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-1.11.2.html",
    "dl": "",
    "gid": "l-eaglercraft-1-11-2",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 41
 },
 {
  "id": "eaglercraft-1-13-2",
  "title": "1.13.2",
  "name": "Eaglercraft 1.13.2",
  "group": "vanilla",
  "desc": "Minecraft Java 1.13.2, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 32
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft%201.13.2-WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-1-13-2-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-1.13.2-JS.html",
    "dl": "",
    "gid": "l-eaglercraft-1-13-2-js",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_Beta_1(?:worlds)?$"
    }
   }
  ],
  "pop": 42
 },
 {
  "id": "eaglercraft-1-14-4",
  "title": "1.14.4",
  "name": "Eaglercraft 1.14.4",
  "group": "vanilla",
  "image": "images/1-14-4.webp",
  "desc": "Minecraft Java 1.14.4, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 33
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_1.14.4_WASM-GC.html",
    "dl": "",
    "gid": "l-eaglercraft-1-14-4-wasm-gc"
   }
  ],
  "pop": 43
 },
 {
  "id": "eaglercraft-1-14-4-u1",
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
   "seed": 34
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_1.14.4_WASM-GC_U1.html",
    "dl": "",
    "gid": "l-eaglercraft-1-14-4-wasm-gc-u1"
   }
  ],
  "pop": 44
 },
 {
  "id": "eaglercraft-1-15-2",
  "title": "1.15.2",
  "name": "Eaglercraft 1.15.2",
  "group": "vanilla",
  "image": "images/1-15-2.webp",
  "desc": "Minecraft Java 1.15.2, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 35
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-1.15.2-WASM_GC.html",
    "dl": "",
    "gid": "l-eaglercraft-1-15-2-wasm-gc"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-1.15.2-JS.html",
    "dl": "",
    "gid": "l-eaglercraft-1-15-2-js",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_12_2_(?:worlds)?$"
    }
   }
  ],
  "pop": 45
 },
 {
  "id": "eaglercraft-1-19-4",
  "title": "1.19.4",
  "name": "Eaglercraft 1.19.4",
  "group": "vanilla",
  "image": "images/1-19-4.webp",
  "desc": "Minecraft Java 1.19.4, playable right in your browser.",
  "scene": {
   "sky": "#bfe0f5",
   "sky2": "#4a7fae",
   "grass": "#eef4f8",
   "dirt": "#7a5a44",
   "stone": "#8a8f99",
   "leaf": "#2f5f3a",
   "sun": "#ffffff",
   "seed": 38
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-1.19.4-WASM-GC.html",
    "dl": "",
    "gid": "l-eaglercraft-1-19-4-wasm-gc"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-1.19.4-JS.html",
    "dl": "",
    "gid": "l-eaglercraft-1-19-4-js"
   }
  ],
  "pop": 46
 },
 {
  "id": "eaglercraft-4k",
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
   "seed": 42
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-4k-JS.html",
    "dl": "",
    "gid": "l-eaglercraft-4k-js"
   }
  ],
  "pop": 47
 },
 {
  "id": "eaglercraft-alpha-1-0-1-01",
  "title": "Alpha 1.0.1_01",
  "name": "Eaglercraft Alpha 1.0.1_01",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Alpha (2010): survival, redstone and, from Alpha 1.2, the Nether.",
  "scene": {
   "sky": "#f5c77a",
   "sky2": "#b0602a",
   "grass": "#e0c080",
   "dirt": "#c89a5a",
   "stone": "#a07a50",
   "leaf": "#6a8a3a",
   "sun": "#fff2b0",
   "seed": 47
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Alpha%201.0.1_01-JS.html",
    "dl": "",
    "gid": "l-alpha-1-0-1-01-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_24_03_(?:worlds)?$"
    }
   }
  ],
  "pop": 48
 },
 {
  "id": "eaglercraft-alpha-1-0-4",
  "title": "Alpha 1.0.4",
  "name": "Eaglercraft Alpha 1.0.4",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Alpha (2010): survival, redstone and, from Alpha 1.2, the Nether.",
  "scene": {
   "sky": "#f5c77a",
   "sky2": "#b0602a",
   "grass": "#e0c080",
   "dirt": "#c89a5a",
   "stone": "#a07a50",
   "leaf": "#6a8a3a",
   "sun": "#fff2b0",
   "seed": 48
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Alpha%201.0.4-JS.html",
    "dl": "",
    "gid": "l-alpha-1-0-4-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_24_03_(?:worlds)?$"
    }
   }
  ],
  "pop": 49
 },
 {
  "id": "eaglercraft-alpha-1-0-6-03",
  "title": "Alpha 1.0.6_03",
  "name": "Eaglercraft Alpha 1.0.6_03",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Alpha (2010): survival, redstone and, from Alpha 1.2, the Nether.",
  "scene": {
   "sky": "#f5c77a",
   "sky2": "#b0602a",
   "grass": "#e0c080",
   "dirt": "#c89a5a",
   "stone": "#a07a50",
   "leaf": "#6a8a3a",
   "sun": "#fff2b0",
   "seed": 49
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%20Alpha%201.0.6_03.html",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-0-6-03",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_0_30_(?:worlds)?$"
    }
   }
  ],
  "pop": 50
 },
 {
  "id": "eaglercraft-alpha-1-0-16-02",
  "title": "Alpha 1.0.16_02",
  "name": "Eaglercraft Alpha 1.0.16_02",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Alpha (2010): survival, redstone and, from Alpha 1.2, the Nether.",
  "scene": {
   "sky": "#f5c77a",
   "sky2": "#b0602a",
   "grass": "#e0c080",
   "dirt": "#c89a5a",
   "stone": "#a07a50",
   "leaf": "#6a8a3a",
   "sun": "#fff2b0",
   "seed": 50
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft%20alpha%201.0.16_02-WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-0-16-02-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft%20alpha%201.0.16_02-JS.html",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-0-16-02-js"
   }
  ],
  "pop": 51
 },
 {
  "id": "eaglercraft-alpha-1-1-2-01",
  "title": "Alpha 1.1.2_01",
  "name": "Eaglercraft Alpha 1.1.2_01",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Alpha (2010): survival, redstone and, from Alpha 1.2, the Nether.",
  "scene": {
   "sky": "#f5c77a",
   "sky2": "#b0602a",
   "grass": "#e0c080",
   "dirt": "#c89a5a",
   "stone": "#a07a50",
   "leaf": "#6a8a3a",
   "sun": "#fff2b0",
   "seed": 51
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_Alpha_1.1.2_01.html",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-1-2-01",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_0_30_(?:worlds)?$"
    }
   }
  ],
  "pop": 52
 },
 {
  "id": "eaglercraft-alpha-1-2-6",
  "title": "Alpha 1.2.6",
  "name": "Eaglercraft Alpha 1.2.6",
  "group": "vanilla",
  "image": "images/a1-2-6.webp",
  "desc": "Minecraft Alpha (2010): survival, redstone and, from Alpha 1.2, the Nether.",
  "scene": {
   "sky": "#f5c77a",
   "sky2": "#b0602a",
   "grass": "#e0c080",
   "dirt": "#c89a5a",
   "stone": "#a07a50",
   "leaf": "#6a8a3a",
   "sun": "#fff2b0",
   "seed": 52
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/eaglercraft-alpha-1.2.6-WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-2-6-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/eaglercraft-alpha-1.2.6.html",
    "dl": "",
    "gid": "l-eaglercraft-alpha-1-2-6",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_Alpha_IndexedDBFilesystem_1_2_6(?:worlds)?$"
    }
   }
  ],
  "pop": 53
 },
 {
  "id": "eaglercraft-beta-1-0-2",
  "title": "Beta 1.0.2",
  "name": "Eaglercraft Beta 1.0.2",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 53
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta_1.0.2.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-0-2",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_(?:worlds)?$"
    }
   }
  ],
  "pop": 54
 },
 {
  "id": "eaglercraft-beta-1-1",
  "title": "Beta 1.1",
  "name": "Eaglercraft Beta 1.1",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 54
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_b1.1.html",
    "dl": "",
    "gid": "l-eaglercraft-b1-1",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_Beta_1(?:worlds)?$"
    }
   }
  ],
  "pop": 55
 },
 {
  "id": "eaglercraft-beta-1-1-02",
  "title": "Beta 1.1_02",
  "name": "Eaglercraft Beta 1.1_02",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 55
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta_1.1_02-JAVS.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-1-02-javs",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_Beta_1(?:worlds)?$"
    }
   }
  ],
  "pop": 56
 },
 {
  "id": "eaglercraft-beta-1-2-02",
  "title": "Beta 1.2_02",
  "name": "Eaglercraft Beta 1.2_02",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 56
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta-1.2_02.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-2-02",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_0_30_(?:worlds_b12_02)?$"
    }
   }
  ],
  "pop": 57
 },
 {
  "id": "eaglercraft-beta-1-3",
  "title": "Beta 1.3",
  "name": "Eaglercraft Beta 1.3",
  "group": "vanilla",
  "image": "images/b1-3.webp",
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 57
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-Beta-1.3-WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-3-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-Beta-1.3-JS.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-3-js"
   },
   {
    "label": "JS (other)",
    "play": "",
    "local": "games/lista/eaglercraft-beta-1.3.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-3",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_beta_IndexedDBFilesystem_1_3(?:worlds)?$"
    }
   }
  ],
  "pop": 58
 },
 {
  "id": "eaglercraft-beta-1-4",
  "title": "Beta 1.4",
  "name": "Eaglercraft Beta 1.4",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 58
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%20Beta%201.4.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-4",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_Beta_1(?:worlds)?$"
    }
   }
  ],
  "pop": 59
 },
 {
  "id": "eaglercraft-beta-1-4-01",
  "title": "Beta 1.4_01",
  "name": "Eaglercraft Beta 1.4_01",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 59
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta_1.4_01.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-4-01",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_Beta_1(?:worlds)?$"
    }
   }
  ],
  "pop": 60
 },
 {
  "id": "eaglercraft-beta-1-5-01",
  "title": "Beta 1.5_01",
  "name": "Eaglercraft Beta 1.5_01",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 60
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%20Beta%201.5_01.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-5-01"
   }
  ],
  "pop": 61
 },
 {
  "id": "eaglercraft-beta-1-6-test-build-3",
  "title": "Beta 1.6 Test Build 3",
  "name": "Eaglercraft Beta 1.6 Test Build 3",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 61
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft%20beta%201.6-tb3-wasm.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-6-tb3-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft%20beta%201.6-tb3.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-6-tb3"
   }
  ],
  "pop": 62
 },
 {
  "id": "eaglercraft-beta-1-6-4",
  "title": "Beta 1.6.4",
  "name": "Eaglercraft Beta 1.6.4",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 62
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Beta-1.6.4.html",
    "dl": "",
    "gid": "l-beta-1-6-4",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_internal_PlatformFilesystem_0_30_(?:worlds)?$"
    }
   }
  ],
  "pop": 63
 },
 {
  "id": "eaglercraft-beta-1-7-3",
  "title": "Beta 1.7.3",
  "name": "Eaglercraft Beta 1.7.3",
  "group": "vanilla",
  "image": "images/b1-7-3.webp",
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 63
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Beta_1.7.3.html",
    "dl": "",
    "gid": "l-beta-1-7-3",
    "nuvem": {
     "bancos": "^_net_PeytonPlayz585_eaglercraft_beta_IndexedDBFilesystem_1_7_3(?:worlds)?$"
    }
   }
  ],
  "pop": 64
 },
 {
  "id": "eaglercraft-beta-1-8-1",
  "title": "Beta 1.8.1",
  "name": "Eaglercraft Beta 1.8.1",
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
   "seed": 64
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft_beta%201.8.1_WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-8-1-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft%20beta%201.8.1.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-8-1"
   }
  ],
  "pop": 65
 },
 {
  "id": "eaglercraft-beta-1-9-pre-release-5",
  "title": "Beta 1.9 Pre-release 5",
  "name": "Eaglercraft Beta 1.9 Pre-release 5",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Beta (2010-2011): beds, pistons, hunger and villages arrive one by one.",
  "scene": {
   "sky": "#6fd0e8",
   "sky2": "#1c4f8a",
   "grass": "#3fa86a",
   "dirt": "#c2b280",
   "stone": "#5a7a8a",
   "leaf": "#2f7a4a",
   "sun": "#fff6d0",
   "seed": 65
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta_1.9_pre_5_WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-9-pre-5-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_Beta_1.9_pre_5.html",
    "dl": "",
    "gid": "l-eaglercraft-beta-1-9-pre-5"
   }
  ],
  "pop": 66
 },
 {
  "id": "eaglercraft-classic-0-0-11a",
  "title": "Classic 0.0.11a",
  "name": "Eaglercraft Classic 0.0.11a",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 66
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.11a-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-11a-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.11a-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-11a-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_11_a_(?:worlds)?$"
    }
   }
  ],
  "pop": 67
 },
 {
  "id": "eaglercraft-classic-0-0-12a-3",
  "title": "Classic 0.0.12a_3",
  "name": "Eaglercraft Classic 0.0.12a_3",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 67
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.12a_3-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-12a-3-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.12a_3-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-12a-3-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_12_a_03_(?:worlds)?$"
    }
   }
  ],
  "pop": 68
 },
 {
  "id": "eaglercraft-classic-0-0-13a-3",
  "title": "Classic 0.0.13a_3",
  "name": "Eaglercraft Classic 0.0.13a_3",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 68
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.13a_3-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-13a-3-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.13a_3-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-13a-3-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_13_a_03_(?:worlds)?$"
    }
   }
  ],
  "pop": 69
 },
 {
  "id": "eaglercraft-classic-0-0-14a-8",
  "title": "Classic 0.0.14a_8",
  "name": "Eaglercraft Classic 0.0.14a_8",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 69
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.14a_8-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-14a-8-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.14a_8-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-14a-8-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_14_a_08_(?:worlds)?$"
    }
   }
  ],
  "pop": 70
 },
 {
  "id": "eaglercraft-classic-0-0-15a",
  "title": "Classic 0.0.15a",
  "name": "Eaglercraft Classic 0.0.15a",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 70
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.15a-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-15a-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.15a-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-15a-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_15_a_(?:worlds)?$"
    }
   }
  ],
  "pop": 71
 },
 {
  "id": "eaglercraft-classic-0-0-16a-2",
  "title": "Classic 0.0.16a_2",
  "name": "Eaglercraft Classic 0.0.16a_2",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 71
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.16a_2-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-16a-2-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.16a_2-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-16a-2-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_16_a_02_(?:worlds)?$"
    }
   }
  ],
  "pop": 72
 },
 {
  "id": "eaglercraft-classic-0-0-17a",
  "title": "Classic 0.0.17a",
  "name": "Eaglercraft Classic 0.0.17a",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 72
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.17a-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-17a-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.17a-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-17a-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_17_a_(?:worlds)?$"
    }
   }
  ],
  "pop": 73
 },
 {
  "id": "eaglercraft-classic-0-0-18a-2",
  "title": "Classic 0.0.18a_2",
  "name": "Eaglercraft Classic 0.0.18a_2",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 73
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.18a_2-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-18a-2-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.18a_2-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-18a-2-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_18_a_02_(?:worlds)?$"
    }
   }
  ],
  "pop": 74
 },
 {
  "id": "eaglercraft-classic-0-0-19a-6",
  "title": "Classic 0.0.19a_6",
  "name": "Eaglercraft Classic 0.0.19a_6",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 74
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.19a_6-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-19a-6-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.19a_6-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-19a-6-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_19_a_06_(?:worlds)?$"
    }
   }
  ],
  "pop": 75
 },
 {
  "id": "eaglercraft-classic-0-0-20-2",
  "title": "Classic 0.0.20_2",
  "name": "Eaglercraft Classic 0.0.20_2",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 75
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.20_2-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-20-2-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.20_2-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-20-2-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_20_a_02_(?:worlds)?$"
    }
   }
  ],
  "pop": 76
 },
 {
  "id": "eaglercraft-classic-0-0-21a",
  "title": "Classic 0.0.21a",
  "name": "Eaglercraft Classic 0.0.21a",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 76
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.21a-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-21a-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.21a-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-21a-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_21_a_(?:worlds)?$"
    }
   }
  ],
  "pop": 77
 },
 {
  "id": "eaglercraft-classic-0-0-22a-5",
  "title": "Classic 0.0.22a_5",
  "name": "Eaglercraft Classic 0.0.22a_5",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 77
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.22a_5-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-22a-5-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.22a_5-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-22a-5-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_22_a_05_(?:worlds)?$"
    }
   }
  ],
  "pop": 78
 },
 {
  "id": "eaglercraft-classic-0-0-23a-01",
  "title": "Classic 0.0.23a_01",
  "name": "Eaglercraft Classic 0.0.23a_01",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 78
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.0.23a_01-WASM.html",
    "dl": "",
    "gid": "l-classic-0-0-23a-01-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.0.23a_01-JS.html",
    "dl": "",
    "gid": "l-classic-0-0-23a-01-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_0_23_a_01_(?:worlds)?$"
    }
   }
  ],
  "pop": 79
 },
 {
  "id": "eaglercraft-classic-0-24-3",
  "title": "Classic 0.24_3",
  "name": "Eaglercraft Classic 0.24_3",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 79
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.24_3-WASM.html",
    "dl": "",
    "gid": "l-classic-0-24-3-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.24_3-JS.html",
    "dl": "",
    "gid": "l-classic-0-24-3-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_24_03_(?:worlds)?$"
    }
   }
  ],
  "pop": 80
 },
 {
  "id": "eaglercraft-classic-0-25-5",
  "title": "Classic 0.25_5",
  "name": "Eaglercraft Classic 0.25_5",
  "group": "vanilla",
  "catalog": true,
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 80
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Classic%200.25_5-WASM.html",
    "dl": "",
    "gid": "l-classic-0-25-5-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.25_5-JS.html",
    "dl": "",
    "gid": "l-classic-0-25-5-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_25_05_(?:worlds)?$"
    }
   }
  ],
  "pop": 81
 },
 {
  "id": "eaglercraft-classic-0-30",
  "title": "Classic 0.30",
  "name": "Eaglercraft Classic 0.30",
  "group": "vanilla",
  "desc": "Minecraft Classic (2009): build with the basic blocks, no hunger and no crafting.",
  "scene": {
   "sky": "#7ec8f0",
   "sky2": "#2a6fb0",
   "grass": "#5fa83a",
   "dirt": "#7a4a2c",
   "stone": "#77777f",
   "leaf": "#3f7a2a",
   "sun": "#fff3c4",
   "seed": 81
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/classic-0.30_WASM.html",
    "dl": "",
    "gid": "l-classic-0-30-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Classic%200.30-JS.html",
    "dl": "",
    "gid": "l-classic-0-30-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_0_30_(?:worlds)?$"
    }
   }
  ],
  "pop": 82
 },
 {
  "id": "eaglercraft-indev",
  "title": "Indev",
  "name": "Eaglercraft Indev",
  "group": "vanilla",
  "image": "images/indev.webp",
  "desc": "The Indev and Infdev era (2010): crafting, mobs and bigger worlds arrive.",
  "scene": {
   "sky": "#8ad0a0",
   "sky2": "#1f5a3a",
   "grass": "#3f8a2a",
   "dirt": "#6a4228",
   "stone": "#6a6f6a",
   "leaf": "#2a5f20",
   "sun": "#f4ffd8",
   "seed": 82
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/eagler-indev.html",
    "dl": "",
    "gid": "l-eagler-indev"
   }
  ],
  "pop": 83
 },
 {
  "id": "eaglercraft-indev-20100214",
  "title": "Indev 20100214",
  "name": "Eaglercraft Indev 20100214",
  "group": "vanilla",
  "catalog": true,
  "desc": "The Indev and Infdev era (2010): crafting, mobs and bigger worlds arrive.",
  "scene": {
   "sky": "#8ad0a0",
   "sky2": "#1f5a3a",
   "grass": "#3f8a2a",
   "dirt": "#6a4228",
   "stone": "#6a6f6a",
   "leaf": "#2a5f20",
   "sun": "#f4ffd8",
   "seed": 83
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Indev_20100214_WASM-GC.html",
    "dl": "",
    "gid": "l-indev-20100214-wasm-gc"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Indev_20100214_JS.html",
    "dl": "",
    "gid": "l-indev-20100214-js"
   }
  ],
  "pop": 84
 },
 {
  "id": "eaglercraft-indev-20100218-0016",
  "title": "Indev 20100218-0016",
  "name": "Eaglercraft Indev 20100218-0016",
  "group": "vanilla",
  "catalog": true,
  "desc": "The Indev and Infdev era (2010): crafting, mobs and bigger worlds arrive.",
  "scene": {
   "sky": "#8ad0a0",
   "sky2": "#1f5a3a",
   "grass": "#3f8a2a",
   "dirt": "#6a4228",
   "stone": "#6a6f6a",
   "leaf": "#2a5f20",
   "sun": "#f4ffd8",
   "seed": 84
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft-Indev-20100218-0016-WASM-GC.html",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100218-0016-wasm-gc"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft-Indev-20100218-0016-JS.html",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100218-0016-js"
   }
  ],
  "pop": 85
 },
 {
  "id": "eaglercraft-indev-20100219",
  "title": "Indev 20100219",
  "name": "Eaglercraft Indev 20100219",
  "group": "vanilla",
  "catalog": true,
  "desc": "The Indev and Infdev era (2010): crafting, mobs and bigger worlds arrive.",
  "scene": {
   "sky": "#8ad0a0",
   "sky2": "#1f5a3a",
   "grass": "#3f8a2a",
   "dirt": "#6a4228",
   "stone": "#6a6f6a",
   "leaf": "#2a5f20",
   "sun": "#f4ffd8",
   "seed": 85
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft%20Indev%2020100219-WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100219-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft%20Indev%2020100219-JS.html",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100219-js"
   }
  ],
  "pop": 86
 },
 {
  "id": "eaglercraft-indev-20100223",
  "title": "Indev 20100223",
  "name": "Eaglercraft Indev 20100223",
  "group": "vanilla",
  "catalog": true,
  "desc": "The Indev and Infdev era (2010): crafting, mobs and bigger worlds arrive.",
  "scene": {
   "sky": "#8ad0a0",
   "sky2": "#1f5a3a",
   "grass": "#3f8a2a",
   "dirt": "#6a4228",
   "stone": "#6a6f6a",
   "leaf": "#2a5f20",
   "sun": "#f4ffd8",
   "seed": 86
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft_indev%2020100223_WASM.html",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100223-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_indev%2020100223_JS.html",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100223-js"
   }
  ],
  "pop": 87
 },
 {
  "id": "eaglercraft-indev-20100233",
  "title": "Indev 20100233",
  "name": "Eaglercraft Indev 20100233",
  "group": "vanilla",
  "catalog": true,
  "desc": "The Indev and Infdev era (2010): crafting, mobs and bigger worlds arrive.",
  "scene": {
   "sky": "#8ad0a0",
   "sky2": "#1f5a3a",
   "grass": "#3f8a2a",
   "dirt": "#6a4228",
   "stone": "#6a6f6a",
   "leaf": "#2a5f20",
   "sun": "#f4ffd8",
   "seed": 87
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/Eaglercraft_indev_20100233-wasm.html",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100233-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/Eaglercraft_indev_20100233.html",
    "dl": "",
    "gid": "l-eaglercraft-indev-20100233"
   }
  ],
  "pop": 88
 },
 {
  "id": "eaglercraft-infdev",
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
   "seed": 88
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/infdev-wasm-gc.html",
    "dl": "",
    "gid": "l-infdev-wasm-gc"
   }
  ],
  "pop": 89
 },
 {
  "id": "eaglercraft-mobile",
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
   "seed": 89
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%20Mobile.html",
    "dl": "",
    "gid": "l-eaglercraft-mobile"
   }
  ],
  "pop": 90
 },
 {
  "id": "eaglercraft-rd-131655",
  "title": "rd-131655",
  "name": "Eaglercraft rd-131655",
  "group": "vanilla",
  "catalog": true,
  "desc": "One of the very first Minecraft test builds (2009): just place and break blocks.",
  "scene": {
   "sky": "#4a4a5a",
   "sky2": "#101018",
   "grass": "#5a5a66",
   "dirt": "#3a3a44",
   "stone": "#2a2a33",
   "leaf": "#3a6a4a",
   "sun": "#9ad0ff",
   "seed": 91
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/rd-131655-WASM.html",
    "dl": "",
    "gid": "l-rd-131655-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/rd-131655-JS.html",
    "dl": "",
    "gid": "l-rd-131655-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_131655_(?:worlds)?$"
    }
   }
  ],
  "pop": 91
 },
 {
  "id": "eaglercraft-rd-132211",
  "title": "rd-132211",
  "name": "Eaglercraft rd-132211",
  "group": "vanilla",
  "desc": "One of the very first Minecraft test builds (2009): just place and break blocks.",
  "scene": {
   "sky": "#4a4a5a",
   "sky2": "#101018",
   "grass": "#5a5a66",
   "dirt": "#3a3a44",
   "stone": "#2a2a33",
   "leaf": "#3a6a4a",
   "sun": "#9ad0ff",
   "seed": 92
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/rd-132211-WASM.html",
    "dl": "",
    "gid": "l-rd-132211-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/rd-132211-JS.html",
    "dl": "",
    "gid": "l-rd-132211-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_132211_(?:worlds)?$"
    }
   }
  ],
  "pop": 92
 },
 {
  "id": "eaglercraft-rd-132328",
  "title": "rd-132328",
  "name": "Eaglercraft rd-132328",
  "group": "vanilla",
  "catalog": true,
  "desc": "One of the very first Minecraft test builds (2009): just place and break blocks.",
  "scene": {
   "sky": "#4a4a5a",
   "sky2": "#101018",
   "grass": "#5a5a66",
   "dirt": "#3a3a44",
   "stone": "#2a2a33",
   "leaf": "#3a6a4a",
   "sun": "#9ad0ff",
   "seed": 93
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/rd-132328-WASM.html",
    "dl": "",
    "gid": "l-rd-132328-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/rd-132328-JS.html",
    "dl": "",
    "gid": "l-rd-132328-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_132328_(?:worlds)?$"
    }
   }
  ],
  "pop": 93
 },
 {
  "id": "eaglercraft-rd-160052",
  "title": "rd-160052",
  "name": "Eaglercraft rd-160052",
  "group": "vanilla",
  "catalog": true,
  "desc": "One of the very first Minecraft test builds (2009): just place and break blocks.",
  "scene": {
   "sky": "#4a4a5a",
   "sky2": "#101018",
   "grass": "#5a5a66",
   "dirt": "#3a3a44",
   "stone": "#2a2a33",
   "leaf": "#3a6a4a",
   "sun": "#9ad0ff",
   "seed": 94
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/pre-release-160052.html",
    "dl": "",
    "gid": "l-pre-release-160052"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/rd-160052-JS.html",
    "dl": "",
    "gid": "l-rd-160052-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_160052_(?:worlds)?$"
    }
   }
  ],
  "pop": 94
 },
 {
  "id": "eaglercraft-rd-161348",
  "title": "rd-161348",
  "name": "Eaglercraft rd-161348",
  "group": "vanilla",
  "catalog": true,
  "desc": "One of the very first Minecraft test builds (2009): just place and break blocks.",
  "scene": {
   "sky": "#4a4a5a",
   "sky2": "#101018",
   "grass": "#5a5a66",
   "dirt": "#3a3a44",
   "stone": "#2a2a33",
   "leaf": "#3a6a4a",
   "sun": "#9ad0ff",
   "seed": 95
  },
  "builds": [
   {
    "label": "WASM",
    "play": "",
    "local": "games/lista/rd-161348-WASM.html",
    "dl": "",
    "gid": "l-rd-161348-wasm"
   },
   {
    "label": "JS",
    "play": "",
    "local": "games/lista/rd-161348-JS.html",
    "dl": "",
    "gid": "l-rd-161348-js",
    "nuvem": {
     "bancos": "^_me_radmanplays_eaglercraft_internal_PlatformFilesystem_161348_(?:worlds)?$"
    }
   }
  ],
  "pop": 95
 },
 {
  "id": "eaglercraft-scratch",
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
   "seed": 96
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft%20Scratch.html",
    "dl": "",
    "gid": "l-eaglercraft-scratch"
   }
  ],
  "pop": 96
 },
 {
  "id": "eaglercraft-scratch-2",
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
   "seed": 97
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglercraft-Scratch.html",
    "dl": "",
    "gid": "l-eaglercraft-scratch-2"
   }
  ],
  "pop": 97
 },
 {
  "id": "eaglercraftz",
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
   "seed": 101
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/EaglercraftZ.html",
    "dl": "",
    "gid": "l-eaglercraftz",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 98
 },
 {
  "id": "eaglet",
  "title": "Eaglet",
  "name": "Eaglet",
  "group": "vanilla",
  "edition": "special",
  "image": "images/eaglet.webp",
  "banner": "images/eaglet-banner.webp",
  "desc": "Something different in the blocky style: try it out.",
  "scene": {
   "sky": "#f8b8d0",
   "sky2": "#7a3a6a",
   "grass": "#7ab84a",
   "dirt": "#7a4a3a",
   "stone": "#8a7a88",
   "leaf": "#f08ab0",
   "sun": "#fff0f6",
   "seed": 102
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eaglet.html",
    "dl": "",
    "gid": "l-eaglet"
   }
  ],
  "pop": 99
 },
 {
  "id": "eaglet-normal-textures",
  "title": "Eaglet (normal textures)",
  "name": "Eaglet (normal textures)",
  "group": "vanilla",
  "edition": "special",
  "image": "images/eaglet.webp",
  "banner": "images/eaglet-banner.webp",
  "desc": "Something different in the blocky style: try it out.",
  "scene": {
   "sky": "#f8b8d0",
   "sky2": "#7a3a6a",
   "grass": "#7ab84a",
   "dirt": "#7a4a3a",
   "stone": "#8a7a88",
   "leaf": "#f08ab0",
   "sun": "#fff0f6",
   "seed": 103
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/EagletWithNormalResources.html",
    "dl": "",
    "gid": "l-eagletwithnormalresources"
   }
  ],
  "pop": 100
 },
 {
  "id": "eaglymc",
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
   "seed": 104
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/EaglyMC.html",
    "dl": "",
    "gid": "l-eaglymc"
   }
  ],
  "pop": 101
 },
 {
  "id": "eb-client-nextgen-cu4",
  "title": "EB Client Nextgen CU4",
  "name": "EB Client Nextgen CU4",
  "group": "modded",
  "edition": "modded",
  "image": "images/eb.webp",
  "banner": "images/eb-banner.webp",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 105
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/EB%20Client%20Nextgen%20CU4.html",
    "dl": "",
    "gid": "l-eb-client-nextgen-cu4"
   }
  ],
  "pop": 102
 },
 {
  "id": "eclipse-client",
  "title": "Eclipse Client",
  "name": "Eclipse Client",
  "group": "modded",
  "edition": "modded",
  "image": "images/eclipse.webp",
  "banner": "images/eclipse-banner.webp",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 106
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Eclipse%20Client.html",
    "dl": "",
    "gid": "l-eclipse-client",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 103
 },
 {
  "id": "huzzium-client",
  "title": "Huzzium Client",
  "name": "Huzzium Client",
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
   "seed": 107
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Huzzium-Client.html",
    "dl": "",
    "gid": "l-huzzium-client"
   }
  ],
  "pop": 104
 },
 {
  "id": "mega-client",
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
   "seed": 109
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Mega%20Client-JS.html",
    "dl": "",
    "gid": "l-mega-client-js",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ],
  "pop": 105
 },
 {
  "id": "minecraft-4k",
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
   "seed": 110
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/mc4k.html",
    "dl": "",
    "gid": "l-mc4k"
   }
  ],
  "pop": 106
 },
 {
  "id": "minecraft-pocket-edition",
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
   "seed": 111
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Minecraft%20Pocket%20Edition.html",
    "dl": "",
    "gid": "l-minecraft-pocket-edition"
   }
  ],
  "pop": 107
 },
 {
  "id": "minicraft",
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
   "seed": 112
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Minicraft.html",
    "dl": "",
    "gid": "l-minicraft"
   }
  ],
  "pop": 108
 },
 {
  "id": "myven-client",
  "title": "Myven Client",
  "name": "Myven Client",
  "group": "modded",
  "edition": "modded",
  "image": "images/myven.webp",
  "banner": "images/myven-banner.webp",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 113
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Myven-Client-WASM.html",
    "dl": "",
    "gid": "l-myven-client-wasm"
   }
  ],
  "pop": 109
 },
 {
  "id": "n0va-client",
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
   "seed": 114
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/N0VA%20CLIENT.html",
    "dl": "",
    "gid": "l-n0va-client",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ],
  "pop": 110
 },
 {
  "id": "precision",
  "title": "Precision",
  "name": "Precision",
  "group": "modded",
  "edition": "modded",
  "image": "images/precision.webp",
  "banner": "images/precision-banner.webp",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 117
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Precision.html",
    "dl": "",
    "gid": "l-precision"
   }
  ],
  "pop": 111
 },
 {
  "id": "prism-client",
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
   "seed": 118
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Prism-Client.html",
    "dl": "",
    "gid": "l-prism-client",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_v1_8_internal_PlatformFilesystem_1_8_8_(?:worlds)?$"
    }
   }
  ],
  "pop": 112
 },
 {
  "id": "tuff-client",
  "title": "Tuff Client",
  "name": "Tuff Client",
  "group": "modded",
  "edition": "modded",
  "image": "images/tuff.webp",
  "banner": "images/tuff-banner.webp",
  "desc": "A client built on Eaglercraft, with its own menus, mods and performance tweaks.",
  "scene": {
   "sky": "#e8603c",
   "sky2": "#3a0f0f",
   "grass": "#8a2a2a",
   "dirt": "#5a1a1a",
   "stone": "#4a2a2a",
   "leaf": "#c0442a",
   "sun": "#ffcf6a",
   "seed": 119
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Tuff_Client_WASM.html",
    "dl": "",
    "gid": "l-tuff-client-wasm"
   }
  ],
  "pop": 113
 },
 {
  "id": "water-client",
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
   "seed": 120
  },
  "builds": [
   {
    "label": "",
    "play": "",
    "local": "games/lista/Water%20Client.html",
    "dl": "",
    "gid": "l-water-client",
    "nuvem": {
     "bancos": "^_net_lax1dude_eaglercraft_sp_VirtualFilesystem_1_5_2_(?:OFFLINE)?$"
    }
   }
  ],
  "pop": 114
 }
];
