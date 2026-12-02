/**
 * CYBERPUNK PENTEST DOCS ENGINE - CONFIGURATION
 * Central configuration for GitHub repository data, themes, and audio player.
 */

window.CYBER_CONFIG = {
  // Target GitHub Repository containing Markdown docs
  github: {
    owner: '3ls3if',
    repo: 'Penetration-Testing-Book',
    branch: 'main',
    summaryFile: 'SUMMARY.md',
    // Fallback files bundled in repository
    fallbackSummaryUrl: 'assets/fallback-summary.md',
    fallbackJsonUrl: 'assets/fallback-summary.json',
    // Raw base URL generator
    getRawBaseUrl: function() {
      return `https://raw.githubusercontent.com/${this.owner}/${this.repo}/${this.branch}/`;
    },
    // File view URL generator
    getGitHubFileUrl: function(path) {
      return `https://github.com/${this.owner}/${this.repo}/blob/${this.branch}/${path}`;
    }
  },

  // Cyberpunk Anime Themes
  themes: [
    {
      id: 'neo-tokyo',
      name: 'Neo Tokyo (Cyber Neon)',
      description: 'Electric Cyan & Hot Pink / Magenta',
      primary: '#00f3ff',
      secondary: '#ff007f',
      accent: '#ffe600',
      bgDark: '#080a12',
      bgCard: '#0f1424'
    },
    {
      id: 'ahom-warrior',
      name: 'Ahom Theme',
      description: 'Imperial Scarlet, Muga Silk Gold & Brahmaputra Jade',
      primary: '#ff1744',
      secondary: '#ffb700',
      accent: '#00f0aa',
      bgDark: '#080507',
      bgCard: '#180d12'
    },
    {
      id: 'matrix-netrunner',
      name: 'Matrix Netrunner (Hacker Green)',
      description: 'Phosphor Green & Terminal Emerald',
      primary: '#00ff66',
      secondary: '#00cc44',
      accent: '#aaff00',
      bgDark: '#040805',
      bgCard: '#08120a'
    },
    {
      id: 'arasaka-corpo',
      name: 'Arasaka Corpo (Blood Neon)',
      description: 'Cyber Crimson & Radiant Amber',
      primary: '#ff003c',
      secondary: '#ff8800',
      accent: '#ffd700',
      bgDark: '#0d090a',
      bgCard: '#1a1012'
    },
    {
      id: 'ghost-shell',
      name: 'Ghost in the Shell (Kusanagi Blue)',
      description: 'Tactical Cobalt & Ice Cerulean',
      primary: '#00b4d8',
      secondary: '#7209b7',
      accent: '#90e0ef',
      bgDark: '#060a17',
      bgCard: '#0d162e'
    },
    {
      id: 'synthwave-sunset',
      name: 'Synthwave 80s (Retro Sunset)',
      description: 'Sunset Orange, Purple & Fuchsia',
      primary: '#ff5e00',
      secondary: '#b5179e',
      accent: '#7209b7',
      bgDark: '#0f0817',
      bgCard: '#1f0d2e'
    }
  ],

  // Supported UI and Blog Document Translation Languages
  languages: [
    { code: 'en', name: 'English', native: 'English', icon: '🌐' },
    { code: 'as', name: 'Assamese', native: 'অসমীয়া', icon: '⚔️' },
    { code: 'zh', name: 'Chinese', native: '中文', icon: '🐉' },
    { code: 'ja', name: 'Japanese', native: '日本語', icon: '⚡' }
  ],

  // Cyberpunk Audio Deck Playlist
  playlist: [
    {
      id: 'procedural-synth',
      title: 'Neural Cyber-Synth (Procedural)',
      artist: 'AI Web Audio Synthesizer',
      type: 'synth', // Generated dynamically via Web Audio API, works 100% offline!
      duration: 'Infinite ∞',
      tag: 'REALTIME SYNTH'
    },
    {
      id: 'procedural-ahom-synth',
      title: 'Ahom War Synth (Procedural)',
      artist: 'Ahom Neural Engine',
      type: 'ahom-synth', // Procedural Ahom Warrior Web Audio Drone & Arp
      duration: 'Infinite ∞',
      tag: 'AHOM WAR SYNTH'
    },
    {
      id: 'the-synapse',
      title: 'The Synapse (Cyberpunk Hong Kong)',
      artist: 'Alexander Brandon (Deus Ex)',
      type: 'stream',
      url: 'assets/audio/the-synapse.mp3',
      duration: '2:18',
      tag: 'TECH PROTOCOL'
    },
    {
      id: 'runner-2049',
      title: '2049 Blade Runner Tribute',
      artist: 'GH0ST // RERUN',
      type: 'stream',
      url: 'assets/audio/runner-2049.mp3',
      duration: '3:47',
      tag: 'AMBIENT CYBER'
    },
    {
      id: 'dark-lonely-water',
      title: 'Dark Lonely Water (Cyber Witch)',
      artist: 'GH0ST // RERUN',
      type: 'stream',
      url: 'assets/audio/cyber-dark-waters.mp3',
      duration: '3:37',
      tag: 'CYBER WITCH'
    },
    {
      id: 'major-crimes',
      title: 'Major Crimes (Cyberpunk 2077)',
      artist: 'HEALTH & Window Weather',
      type: 'stream',
      url: 'assets/audio/cyberpunk-major-crimes.mp3',
      duration: '3:33',
      tag: 'CYBERPUNK 2077'
    },
    {
      id: 'stay-at-your-house',
      title: 'I Really Want to Stay At Your House',
      artist: 'Rosa Walton (Cyberpunk: Edgerunners)',
      type: 'stream',
      url: 'assets/audio/edgerunners-stay-at-your-house.mp3',
      duration: '4:22',
      tag: 'EDGERUNNERS'
    },
    {
      id: 'cyberpunk-2077-theme',
      title: 'Cyberpunk 2077 Theme',
      artist: 'Marcin Przybyłowicz / P.T. Adamczyk',
      type: 'stream',
      url: 'assets/audio/cyberpunk-2077-theme.mp3',
      duration: '5:49',
      tag: 'CYBERPUNK 2077'
    },
    {
      id: 'kim-and-jessie',
      title: 'Kim & Jessie',
      artist: 'M83',
      type: 'stream',
      url: 'assets/audio/m83-kim-and-jessie.mp3',
      duration: '5:23',
      tag: 'SYNTHPOP'
    },
    {
      id: 'confess-to-you',
      title: 'Confess To You (Extended Version)',
      artist: 'LIM KIM',
      type: 'stream',
      url: 'assets/audio/lim-kim-confess-to-you.mp3',
      duration: '8:25',
      tag: 'K-INDIE / OST'
    },
    {
      id: 'nevada-slowed',
      title: 'Nevada (Slowed + Reverb)',
      artist: 'Vicetone feat. Cozi Zuehlsdorff',
      type: 'stream',
      url: 'assets/audio/vicetone-nevada-slowed.mp3',
      duration: '4:31',
      tag: 'CHILLSTEP'
    },
    {
      id: 'nyc-streets',
      title: 'NYC Streets (Cyberpunk Ambient)',
      artist: 'Alexander Brandon (Deus Ex)',
      type: 'stream',
      url: 'https://archive.org/download/deus_ex_soundtrack/06-Nyc%20Streets.mp3',
      duration: '2:17',
      tag: 'CYBER STREETS'
    },
    {
      id: 'nyc-bar',
      title: 'NYC Cyber Club Bar',
      artist: 'Alexander Brandon (Deus Ex)',
      type: 'stream',
      url: 'https://archive.org/download/deus_ex_soundtrack/32-Nyc%20Bar.mp3',
      duration: '5:11',
      tag: 'CYBER LOUNGE'
    },
    {
      id: 'nightwave-plaza',
      title: 'Nightwave Plaza Live 24/7',
      artist: 'Global Cyber Radio',
      type: 'stream',
      url: 'https://radio.plaza.one/mp3',
      duration: 'LIVE 24/7',
      tag: 'VAPORWAVE RADIO'
    }
  ],

  // Category Color Palette for Knowledge Graph & Badges
  categoryColors: {
    '📘 PENETRATION TESTING BOOK': '#00f3ff',
    '☮️ PENTESTING PROCESS': '#00ff66',
    '🪟 Windows Privilege Escalation': '#00d0ff',
    '🐧 Linux Privilege Escalation': '#ffaa00',
    '🐧 Linux Exploit Development Tools': '#ffd166',
    '🕸️ Web Application Pentesting': '#ff007f',
    '🔁 Reverse Engineering': '#9d4edd',
    '🦹‍♂️ Network Pentesting 101': '#4cc9f0',
    '🔅 Internet of Things': '#00ffa6',
    '🚔 Automotive Pentesting': '#ff5e00',
    '🗳️ Container Pentesting': '#00b4d8',
    '🌆 SMART CITY PENTESTING': '#b5179e',
    '🪦 ACTIVE DIRECTORY PENTESTING': '#ff003c',
    '☄️ Command and Control': '#f72585',
    '🦋 PENTESTING CISCO DEVICES': '#38b000',
    'RED TEAMING': '#e63946',
    'General': '#00f3ff'
  },

  categoryPalette: [
    '#00f3ff', '#ff007f', '#00ff66', '#ffb700', '#ff003c',
    '#b5179e', '#4cc9f0', '#f72585', '#00ffa6', '#ff8800',
    '#9d4edd', '#ffd166', '#38b000', '#00b4d8', '#e63946'
  ],

  getCategoryColor: function(category) {
    if (!category) return '#00f3ff';
    if (this.categoryColors[category]) return this.categoryColors[category];
    let hash = 0;
    for (let i = 0; i < category.length; i++) {
      hash = ((hash << 5) - hash) + category.charCodeAt(i);
      hash |= 0;
    }
    const idx = Math.abs(hash) % this.categoryPalette.length;
    return this.categoryPalette[idx];
  }
};
