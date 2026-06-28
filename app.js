// Dream House Girls — v0.2.0
// Vanilla JS only. No framework. No library.

// ── Outfit Data ──
// Each outfit defines top and bottom layer colors.
// Extend this object when new outfits are added.
var OUTFITS = {
  OUTFIT_001: { top: '#b89ee0', bottom: '#9ec4e0' },
  OUTFIT_002: { top: '#e09eb8', bottom: '#e0c49e' },
  OUTFIT_003: { top: '#9ee0b8', bottom: '#9eb8e0' },
  OUTFIT_004: { top: '#e0d09e', bottom: '#c49ee0' },
  OUTFIT_005: { top: '#e09e9e', bottom: '#9ee0d0' },
  OUTFIT_006: { top: '#b8e09e', bottom: '#e09eb8' }
};

// ── State ──
var state = {
  currentOutfit: 'OUTFIT_001'
};

// ── CharacterManager ──
var CharacterManager = {

  // Apply an outfit to one character instance by prefix.
  // prefix: 'home' | 'bedroom'
  applyOutfit: function(prefix, outfitId) {
    var outfit = OUTFITS[outfitId];
    if (!outfit) return;
    var topEl    = document.getElementById(prefix + '-top');
    var bottomEl = document.getElementById(prefix + '-bottom');
    if (topEl)    topEl.style.backgroundColor    = outfit.top;
    if (bottomEl) bottomEl.style.backgroundColor = outfit.bottom;
  },

  // Refresh all character instances to match current state.
  refresh: function() {
    CharacterManager.applyOutfit('home',    state.currentOutfit);
    CharacterManager.applyOutfit('bedroom', state.currentOutfit);
  },

  // Load character — called once on init.
  load: function() {
    CharacterManager.refresh();
  }

};

// ── Navigation ──
function showScreen(id) {
  var screens = document.querySelectorAll('.screen');
  screens.forEach(function(s) {
    s.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

// ── Outfit Switching ──
function selectOutfit(outfitId) {
  state.currentOutfit = outfitId;

  // Update selected highlight on outfit cards
  var cards = document.querySelectorAll('.outfit-card');
  cards.forEach(function(card) {
    card.classList.toggle('selected', card.textContent.trim() === outfitId);
  });

  // Delegate color update to CharacterManager
  CharacterManager.refresh();
}

// ── Init ──
CharacterManager.load();
