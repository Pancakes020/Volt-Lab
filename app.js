/* ============================================================
   Volt Lab — logic gate sandbox
   ============================================================ */

(() => {
  'use strict';

  /* ---------- Part definitions ---------- */

  const AND_TABLE = [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]];
  const OR_TABLE = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]];
  const NOT_TABLE = [[0, 1], [1, 0]];
  const XOR_TABLE = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
  const NAND_TABLE = [[0, 0, 1], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
  const NOR_TABLE = [[0, 0, 1], [0, 1, 0], [1, 0, 0], [1, 1, 0]];
  const XNOR_TABLE = [[0, 0, 1], [0, 1, 0], [1, 0, 0], [1, 1, 1]];

  const PARTS = {
    toggle: {
      name: 'Toggle',
      fullName: 'Toggle Switch',
      kind: 'input',
      inputs: 0,
      outputs: 1,
      short: 'A hand switch. ON sends 1, OFF sends 0.',
      tagline: 'A hand switch. ON sends 1, OFF sends 0.',
      formulaLabel: 'Signal',
      formula: 'OUT = 0 or 1',
      what: 'A Toggle is a hand switch. When it is ON, it sends HIGH (1). When it is OFF, it sends LOW (0). Click it on the board to flip it.',
      uses: [
        'Testing a gate by hand.',
        'Holding an input at 1 or 0 while you build.'
      ]
    },
    and: {
      name: 'AND',
      fullName: 'AND Gate',
      kind: 'gate',
      inputs: 2,
      outputs: 1,
      short: 'Switch A AND Switch B must be ON to light the lamp.',
      tagline: 'Switch A AND Switch B must be ON to light the lamp.',
      formulaLabel: 'Logic',
      formula: 'Y = A · B',
      eval: (a, b) => (a && b ? 1 : 0),
      table: AND_TABLE,
      what: 'AND gives a HIGH output only when Switch A and Switch B are both ON (HIGH). If either switch is OFF (LOW), the output is LOW.',
      uses: [
        'Deciding when two conditions must both be true, like a key AND a button unlocking a door.',
        'Blocking a signal: one LOW input stops the whole path.'
      ]
    },
    or: {
      name: 'OR',
      fullName: 'OR Gate',
      kind: 'gate',
      inputs: 2,
      outputs: 1,
      short: 'Switch A OR Switch B can light the lamp.',
      tagline: 'Switch A OR Switch B can light the lamp.',
      formulaLabel: 'Logic',
      formula: 'Y = A + B',
      eval: (a, b) => (a || b ? 1 : 0),
      table: OR_TABLE,
      what: 'OR gives a HIGH output when Switch A, Switch B, or both are ON (HIGH). The output is LOW only when both switches are OFF (LOW).',
      uses: [
        'Combining two ways to turn something on, like either of two doorbell buttons.',
        'Passing a signal when any one source is active.'
      ]
    },
    not: {
      name: 'NOT',
      fullName: 'NOT Gate',
      kind: 'gate',
      inputs: 1,
      outputs: 1,
      short: 'NOT flips the signal: ON becomes OFF.',
      tagline: 'NOT flips the signal: ON becomes OFF.',
      formulaLabel: 'Logic',
      formula: 'Y = ¬A',
      eval: (a) => (a ? 0 : 1),
      table: NOT_TABLE,
      what: 'NOT has one input. It turns ON (HIGH) into OFF (LOW), and OFF (LOW) into ON (HIGH). It is also called an inverter.',
      uses: [
        'Making an inverter, such as turning a "door closed" signal into "door open".',
        'Building other gates and simple on/off controls.'
      ]
    },
    xor: {
      name: 'XOR',
      fullName: 'XOR Gate',
      kind: 'gate',
      inputs: 2,
      outputs: 1,
      short: 'Exclusive OR: ON when Switch A and Switch B are different.',
      tagline: 'Exclusive OR: ON when Switch A and Switch B are different.',
      formulaLabel: 'Logic',
      formula: 'Y = A ⊕ B',
      eval: (a, b) => (a !== b ? 1 : 0),
      table: XOR_TABLE,
      what: 'XOR means Exclusive OR. It gives a HIGH output when Switch A and Switch B are different: one ON and one OFF. When both switches are the same, the output is LOW.',
      uses: [
        'Checking whether two bits differ.',
        'Binary addition and parity checks.',
        'Two-way switches that turn a light on from either end.'
      ]
    },
    nand: {
      name: 'NAND',
      fullName: 'NAND Gate',
      kind: 'gate',
      inputs: 2,
      outputs: 1,
      short: 'Not AND: OFF only when Switch A AND Switch B are ON.',
      tagline: 'Not AND: OFF only when Switch A AND Switch B are ON.',
      formulaLabel: 'Logic',
      formula: 'Y = ¬(A · B)',
      eval: (a, b) => (a && b ? 0 : 1),
      table: NAND_TABLE,
      what: 'NAND means Not AND. It is an AND gate with its output flipped. It gives a LOW output only when Switch A and Switch B are both ON. In every other case, the output is HIGH.',
      uses: [
        'Building other logic gates from one kind of part.',
        'Simple latches and safety circuits that default to on.'
      ]
    },
    nor: {
      name: 'NOR',
      fullName: 'NOR Gate',
      kind: 'gate',
      inputs: 2,
      outputs: 1,
      short: 'Not OR: ON only when neither switch is ON.',
      tagline: 'Not OR: ON only when neither switch is ON.',
      formulaLabel: 'Logic',
      formula: 'Y = ¬(A + B)',
      eval: (a, b) => (a || b ? 0 : 1),
      table: NOR_TABLE,
      what: 'NOR means Not OR. It is an OR gate with its output flipped. It gives a HIGH output only when both switches are OFF (LOW).',
      uses: [
        'Detecting when nothing is active.',
        'Simple memory latches and cross-coupled circuits.'
      ]
    },
    xnor: {
      name: 'XNOR',
      fullName: 'XNOR Gate',
      kind: 'gate',
      inputs: 2,
      outputs: 1,
      short: 'Exclusive NOR: ON when both switches match.',
      tagline: 'Exclusive NOR: ON when both switches match.',
      formulaLabel: 'Logic',
      formula: 'Y = ¬(A ⊕ B)',
      eval: (a, b) => (a === b ? 1 : 0),
      table: XNOR_TABLE,
      what: 'XNOR means Exclusive NOR. It is XOR with its output flipped. It gives a HIGH output when Switch A and Switch B are the same: both ON or both OFF.',
      uses: [
        'Equality checks: "are these two bits the same?"',
        'Parity checks and simple comparators.'
      ]
    },
    lamp: {
      name: 'Lamp',
      fullName: 'Lamp',
      kind: 'output',
      inputs: 1,
      outputs: 0,
      short: 'Lights up when its input is ON (1).',
      tagline: 'Lights up when its input is ON (1).',
      formulaLabel: 'Signal',
      formula: 'GLOWS WHEN IN = 1',
      what: 'A Lamp is an output. It glows amber when its input is ON (HIGH, 1) and stays dark when the input is OFF (LOW, 0).',
      uses: [
        'Showing the result of a circuit.',
        'Checking whether a logic idea works.'
      ]
    }
  };

  const PART_ORDER = ['toggle', 'and', 'or', 'not', 'xor', 'nand', 'nor', 'xnor', 'lamp'];
  const PALETTE_GROUPS = [
    { label: 'Input', types: ['toggle'] },
    { label: 'Gates', types: ['and', 'or', 'not', 'xor', 'nand', 'nor', 'xnor'] },
    { label: 'Output', types: ['lamp'] }
  ];

  const NODE_SIZES = {
    gate: { w: 114, h: 82 },
    toggle: { w: 118, h: 82 },
    lamp: { w: 96, h: 96 }
  };

  const MIN_SCALE = 0.4;
  const MAX_SCALE = 2;
  const STEP_COUNT = 9;

  /* ---------- Small helpers ---------- */

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const pad2 = (value) => String(value).padStart(2, '0');
  const kindOf = (type) => PARTS[type].kind;
  const sizeOf = (type) => {
    const def = PARTS[type];
    if (def && def.kind === 'custom') return { w: def.width || 132, h: def.height || customHeight(def) };
    return NODE_SIZES[kindOf(type) === 'gate' ? 'gate' : type];
  };

  function escapeAttr(value) {
    return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  /* ---------- SVG icons ---------- */

  function gateIcon(type) {
    const hasBubble = ['not', 'nand', 'nor', 'xnor'].includes(type);
    const isXor = ['xor', 'xnor'].includes(type);
    const ys = type === 'not' ? [16] : [10.5, 21.5];
    let body = '';
    let inputEnd = 10;
    let end = 27;
    let extra = '';

    if (type === 'and' || type === 'nand') {
      body = '<path d="M8 5 H17 A11 11 0 0 1 17 27 H8 Z"/>';
      inputEnd = 8;
      end = 28;
    } else if (type === 'or' || type === 'nor') {
      body = '<path d="M8 5 Q21 5 31 16 Q21 27 8 27 Q14 16 8 5 Z"/>';
      end = 31;
    } else if (type === 'xor' || type === 'xnor') {
      body = '<path d="M8 5 Q21 5 31 16 Q21 27 8 27 Q14 16 8 5 Z"/>';
      extra = '<path d="M3.8 5 Q9.8 16 3.8 27"/>';
      inputEnd = 9.6;
      end = 31;
    } else {
      body = '<path d="M10 6 L27 16 L10 26 Z"/>';
      end = 27;
    }

    const inputs = ys.map((y) => `<path d="M1 ${y} H${inputEnd}"/>`).join('');
    const bubble = hasBubble ? `<circle cx="${end + 2.7}" cy="16" r="2.7"/>` : '';
    const outStart = hasBubble ? end + 5.4 : end;

    return `<svg viewBox="0 0 40 32" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inputs}${extra}${body}${bubble}<path d="M${outStart} 16 H39"/></g></svg>`;
  }

  function toggleIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2" y="7" width="20" height="10" rx="5" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="16" cy="12" r="3" fill="currentColor"/></svg>';
  }

  function lampIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.2 18h5.6"/><path d="M10.2 21h3.6"/><path d="M8.2 15.2a6 6 0 1 1 7.6 0c-.7.8-1.1 1.6-1.3 2.3h-5c-.2-.7-.6-1.5-1.3-2.3Z"/><path d="M12 2.4v1.2M4.8 5.2l.9.9M19.2 5.2l-.9.9M2.6 12.5h1.3M20.1 12.5h1.3"/></g><path class="lamp-fill" d="M8.2 15.2a6 6 0 1 1 7.6 0c-.7.8-1.1 1.6-1.3 2.3h-5c-.2-.7-.6-1.5-1.3-2.3Z" fill="currentColor" opacity="0"/></svg>';
  }

  function customIcon() {
    return '<svg viewBox="0 0 40 32" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="6" width="22" height="20" rx="4"/><path d="M14 6V2.5M20 6V2.5M26 6V2.5M14 26v3.5M20 26v3.5M26 26v3.5M9 12H5.5M9 20H5.5M31 12h3.5M31 20h3.5"/><path d="M16 16h8M20 12v8"/></g></svg>';
  }

  function wireIcon() {
    return '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 9c8 0 6 14 14 14h6"/><circle cx="5" cy="9" r="2.6" fill="currentColor"/><circle cx="27" cy="23" r="2.6" fill="currentColor"/></g></svg>';
  }

  function iconFor(type) {
    const def = PARTS[type];
    if (def && def.kind === 'custom') return customIcon();
    if (type === 'toggle') return toggleIcon();
    if (type === 'lamp') return lampIcon();
    return gateIcon(type);
  }

  const BOLT_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13.2 2.2 4.6 13.4h5.9L9.4 21.8l8.9-11.6h-6.1l1-8Z" fill="currentColor"/></svg>';
  const SPARK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5 14.2 9l6.5 2.2-6.5 2.2L12 20l-2.2-6.6L3.3 11.2 9.8 9 12 2.5Z" fill="currentColor"/><circle cx="19" cy="4.4" r="1.5" fill="currentColor"/></svg>';

  /* ---------- State and DOM references ---------- */

  const state = {
    parts: [],
    wires: [],
    nextId: 1,
    values: {},
    extraValues: {},
    selected: null,
    multi: null,
    boxSelect: null,
    suppressContextMenuUntil: 0,
    guideType: null,
    view: { x: 0, y: 0, scale: 1 },
    drag: null,
    pan: null,
    wiring: null,
    compact: false,
    tutorial: { active: false, step: 0, doneCurrent: true, focusId: null }
  };

  const LIBRARY_KEY = 'voltLabSavedPartsV1';
  const GUIDE_PROGRESS_KEY = 'voltLabGuideProgressV1';
  const TUTORIAL_SEEN_KEY = 'voltLabTutorialSeenV1';
  const savedGroups = [];
  const undoStack = [];
  const redoStack = [];
  const UNDO_LIMIT = 60;
  let clipboard = null;

  let clearArmed = false;
  let clearTimer = null;
  let toastTimer = null;
  let guideExpandedId = null;
  let guideSelectedId = null;
  let guideDoneState = {};
  let guideInitialized = false;
  let guideAnnouncements = true;
  let taskHighlight = { parts: new Set(), wires: new Set() };

  const $ = (selector) => document.querySelector(selector);

  const els = {
    palette: $('#palette'),
    paletteScroll: $('#paletteScroll'),
    board: $('#board'),
    world: $('#world'),
    nodes: $('#nodes'),
    wires: $('#wires'),
    wireLayer: $('#wireLayer'),
    selectionBox: $('#selectionBox'),
    tempWire: $('#tempWire'),
    emptyState: $('#emptyState'),
    emptyStart: $('#emptyStart'),
    starterBtn: $('#starterBtn'),
    stats: $('#boardStats'),
    zoomLabel: $('#zoomLabel'),
    zoomIn: $('#zoomIn'),
    zoomOut: $('#zoomOut'),
    fitBtn: $('#fitBtn'),
    undoBtn: $('#undoBtn'),
    redoBtn: $('#redoBtn'),
    tidyBtn: $('#tidyBtn'),
    clearBtn: $('#clearBtn'),
    loadBtn: $('#loadBtn'),
    saveBtn: $('#saveBtn'),
    loadFileInput: $('#loadFileInput'),
    buildGuideBtn: $('#buildGuideBtn'),
    buildGuidePanel: $('#buildGuidePanel'),
    closeBuildGuide: $('#closeBuildGuide'),
    buildGuideBody: $('#buildGuideBody'),
    guideProgressText: $('#guideProgressText'),
    guideProgressBar: $('#guideProgressBar'),
    quizBtn: $('#quizBtn'),
    quiz: $('#quiz'),
    quizShade: $('#quizShade'),
    quizCard: $('#quizCard'),
    quizClose: $('#quizClose'),
    quizCloseBottom: $('#quizCloseBottom'),
    quizKicker: $('#quizKicker'),
    quizProgress: $('#quizProgress'),
    quizDots: $('#quizDots'),
    quizTitle: $('#quizTitle'),
    quizPrompt: $('#quizPrompt'),
    quizBody: $('#quizBody'),
    quizFeedback: $('#quizFeedback'),
    quizCheck: $('#quizCheck'),
    quizNext: $('#quizNext'),
    quizRetry: $('#quizRetry'),
    tutorialBtn: $('#tutorialBtn'),
    guideToggle: $('#guideToggle'),
    inspector: $('#inspector'),
    inspectorBody: $('#inspectorBody'),
    closeGuide: $('#closeGuide'),
    toast: $('#toast'),
    tutorial: $('#tutorial'),
    tutShade: $('#tutorialShade'),
    tutSpot: $('#tutorialSpot'),
    tutCard: $('#tutorialCard'),
    tutArt: $('#tutArt'),
    tutKicker: $('#tutKicker'),
    tutDots: $('#tutDots'),
    tutTitle: $('#tutTitle'),
    tutBody: $('#tutBody'),
    tutTip: $('#tutTip'),
    tutTipText: $('#tutTipText'),
    tutStatus: $('#tutStatus'),
    tutStatusText: $('#tutStatusText'),
    tutSkip: $('#tutSkip'),
    tutAuto: $('#tutAuto'),
    tutNext: $('#tutNext')
  };

  /* ---------- Lookups ---------- */

  function partById(id) {
    return state.parts.find((part) => part.id === id) || null;
  }

  function wireById(id) {
    return state.wires.find((wire) => wire.id === id) || null;
  }

  function wireInto(partId, port) {
    return state.wires.find((wire) => wire.to.part === partId && wire.to.port === port) || null;
  }

  function outputValue(partId, port = 0) {
    if (port === 0) return state.values[partId] ? 1 : 0;
    return state.extraValues[`${partId}:${port}`] ? 1 : 0;
  }

  function inputValuesFor(part) {
    const def = PARTS[part.type];
    const values = [];
    for (let i = 0; i < def.inputs; i += 1) {
      const wire = wireInto(part.id, i);
      values.push(wire ? outputValue(wire.from.part, wire.from.port) : 0);
    }
    return values;
  }

  function customHeight(def) {
    const rows = Math.max(def.inputs || 0, def.outputs || 0, 1);
    return clamp(82 + Math.max(0, rows - 2) * 22, 82, 360);
  }

  function customPortTop(index, count) {
    if (count <= 1) return 50;
    if (count === 2) return index === 0 ? 30 : 70;
    return 18 + (index * 64) / (count - 1);
  }

  /* ---------- Saved parts library ---------- */

  function persistSavedLibrary() {
    try {
      window.localStorage.setItem(LIBRARY_KEY, JSON.stringify(savedGroups));
    } catch (error) {
      // Storage can be blocked. Saved parts still work for this session.
    }
  }

  function registerCustomDefinition(raw, options = {}) {
    if (!raw || typeof raw !== 'object') return null;
    const type = typeof raw.type === 'string' ? raw.type : '';
    if (!type.startsWith('custom:') || type.length > 80) return null;
    if (PARTS[type] && PARTS[type].kind !== 'custom') return null;
    const name = String(raw.name || '').trim().replace(/\s+/g, ' ').slice(0, 28);
    if (!name) return null;
    const original = raw.original;
    if (!original || !Array.isArray(original.parts) || !Array.isArray(original.wires)
      || original.parts.length === 0 || original.parts.length > 300) return null;

    const parts = [];
    const partIds = new Set();
    for (const item of original.parts) {
      if (!item || typeof item !== 'object' || typeof item.id !== 'string' || typeof item.type !== 'string') return null;
      if (partIds.has(item.id) || !Object.prototype.hasOwnProperty.call(PARTS, item.type)) return null;
      if (!Number.isFinite(item.x) || !Number.isFinite(item.y)) return null;
      partIds.add(item.id);
      parts.push({
        id: item.id,
        type: item.type,
        x: clamp(Math.round(item.x), -20000, 20000),
        y: clamp(Math.round(item.y), -20000, 20000),
        value: item.type === 'toggle' && item.value === 1 ? 1 : 0
      });
    }

    const byId = new Map(parts.map((part) => [part.id, part]));
    const wires = [];
    const usedInputs = new Set();
    for (const item of original.wires) {
      if (!item || typeof item !== 'object' || !item.from || !item.to) continue;
      const fromPart = byId.get(item.from.part);
      const toPart = byId.get(item.to.part);
      if (!fromPart || !toPart || fromPart.id === toPart.id) continue;
      const fromDef = PARTS[fromPart.type];
      const toDef = PARTS[toPart.type];
      const fromPort = Number(item.from.port);
      const toPort = Number(item.to.port);
      if (!fromDef.outputs || !toDef.inputs) continue;
      if (!Number.isInteger(fromPort) || fromPort < 0 || fromPort >= fromDef.outputs) continue;
      if (!Number.isInteger(toPort) || toPort < 0 || toPort >= toDef.inputs) continue;
      const key = `${toPart.id}:${toPort}`;
      if (usedInputs.has(key)) continue;
      usedInputs.add(key);
      wires.push({
        id: typeof item.id === 'string' ? item.id : `w${wires.length + 1}`,
        from: { part: fromPart.id, port: fromPort },
        to: { part: toPart.id, port: toPort }
      });
    }

    const inputPorts = [];
    if (Array.isArray(raw.inputPorts)) {
      for (const port of raw.inputPorts) {
        if (!port || typeof port !== 'object') continue;
        const part = byId.get(port.part);
        if (!part) continue;
        if (port.kind === 'toggle' && part.type === 'toggle') {
          inputPorts.push({ kind: 'toggle', part: part.id });
        } else if (port.kind === 'input') {
          const pdef = PARTS[part.type];
          const index = Number(port.port);
          if (pdef.inputs && Number.isInteger(index) && index >= 0 && index < pdef.inputs) {
            inputPorts.push({ kind: 'input', part: part.id, port: index });
          }
        }
      }
    }

    const outputPorts = [];
    if (Array.isArray(raw.outputPorts)) {
      for (const port of raw.outputPorts) {
        if (!port || typeof port !== 'object') continue;
        const part = byId.get(port.part);
        if (!part) continue;
        if (port.kind === 'lamp' && part.type === 'lamp') {
          outputPorts.push({ kind: 'lamp', part: part.id });
        } else if (port.kind === 'output') {
          const pdef = PARTS[part.type];
          const index = Number(port.port);
          if (pdef.outputs && Number.isInteger(index) && index >= 0 && index < pdef.outputs) {
            outputPorts.push({ kind: 'output', part: part.id, port: index });
          }
        }
      }
    }

    const def = {
      type,
      name,
      fullName: name,
      kind: 'custom',
      inputs: inputPorts.length,
      outputs: outputPorts.length,
      short: `${inputPorts.length} in · ${outputPorts.length} out`,
      tagline: 'A saved part made from your selection.',
      formulaLabel: 'Saved part',
      formula: `${inputPorts.length} input${inputPorts.length === 1 ? '' : 's'} → ${outputPorts.length} output${outputPorts.length === 1 ? '' : 's'}`,
      what: `This is a saved part made from ${parts.length} part${parts.length === 1 ? '' : 's'}. It does the same thing as the circuit you saved.`,
      uses: ['Reusing a circuit you built.', 'Keeping a big design small on the board.'],
      custom: true,
      original: { parts, wires },
      inputPorts,
      outputPorts
    };
    def.width = 132;
    def.height = customHeight(def);
    PARTS[type] = def;
    if (options.addToLibrary && !savedGroups.some((item) => item.type === type)) savedGroups.push(def);
    if (options.persist) persistSavedLibrary();
    return def;
  }

  function loadSavedLibrary() {
    let list = [];
    try {
      const raw = window.localStorage.getItem(LIBRARY_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) list = parsed;
    } catch (error) {
      return;
    }
    let pending = list.slice();
    for (let pass = 0; pass < 4 && pending.length > 0; pass += 1) {
      const next = [];
      for (const item of pending) {
        if (!registerCustomDefinition(item, { addToLibrary: true, persist: false })) next.push(item);
      }
      pending = next;
    }
  }

  function collectCustomDefinitions(parts) {
    const result = [];
    const seen = new Set();
    const visit = (partList) => {
      for (const part of partList) {
        const def = PARTS[part.type];
        if (!def || def.kind !== 'custom' || seen.has(def.type)) continue;
        seen.add(def.type);
        visit(def.original.parts);
        result.push(def);
      }
    };
    visit(parts);
    return result;
  }

  /* ---------- Palette ---------- */

  function paletteItemHTML(type) {
    const def = PARTS[type];
    return `
      <button class="part-item" type="button" draggable="true" data-type="${type}" aria-label="Add ${escapeAttr(def.fullName)}: ${escapeAttr(def.short)}">
        <span class="part-icon" aria-hidden="true">${iconFor(type)}</span>
        <span class="part-text">
          <span class="part-name">${escapeAttr(def.name)}</span>
          <span class="part-short">${escapeAttr(def.short)}</span>
        </span>
        <span class="part-add" aria-hidden="true">+</span>
      </button>`;
  }

  function buildPalette() {
    const saved = savedGroups.length
      ? `<section class="palette-group palette-group-saved" aria-label="Saved parts">
          <h3>Saved parts</h3>
          ${savedGroups.map((def) => paletteItemHTML(def.type)).join('')}
        </section>`
      : '';
    const groups = PALETTE_GROUPS.map((group) => `
      <section class="palette-group" aria-label="${group.label} parts">
        <h3>${group.label}</h3>
        ${group.types.map((type) => paletteItemHTML(type)).join('')}
      </section>
    `).join('');
    els.paletteScroll.innerHTML = saved + groups;
  }

  /* ---------- Board rendering ---------- */

  function nodeHTML(part) {
    const def = PARTS[part.type];
    const kind = def.kind;
    const size = sizeOf(part.type);
    const selected = isPartSelected(part.id);
    const inputs = kind === 'gate' ? ` data-inputs="${def.inputs}"` : '';
    let face = '';
    let ports = '';

    if (kind === 'gate') {
      ports += `<button class="port" type="button" data-dir="in" data-port="0" data-part="${part.id}" aria-label="${def.name} input A" title="Input A"></button>`;
      if (def.inputs === 2) {
        ports += `<button class="port" type="button" data-dir="in" data-port="1" data-part="${part.id}" aria-label="${def.name} input B" title="Input B"></button>`;
      }
      ports += `<button class="port" type="button" data-dir="out" data-port="0" data-part="${part.id}" aria-label="${def.name} output" title="Output"></button>`;
      face = `
        <div class="node-glyph" aria-hidden="true">${gateIcon(part.type)}</div>
        <div class="node-caption">${def.name}</div>`;
    } else if (kind === 'input') {
      ports += `<button class="port" type="button" data-dir="out" data-port="0" data-part="${part.id}" aria-label="Toggle output" title="Output"></button>`;
      face = `
        <div class="toggle-face" aria-hidden="true">
          <span class="toggle-state">OFF</span>
          <span class="toggle-track"><span class="toggle-knob"></span></span>
        </div>
        <div class="node-caption">Toggle</div>`;
    } else if (kind === 'custom') {
      for (let index = 0; index < def.inputs; index += 1) {
        ports += `<button class="port" type="button" data-dir="in" data-port="${index}" data-part="${part.id}" style="top:${customPortTop(index, def.inputs)}%" aria-label="${escapeAttr(def.name)} input ${index + 1}" title="Input ${index + 1}"></button>`;
      }
      for (let index = 0; index < def.outputs; index += 1) {
        ports += `<button class="port" type="button" data-dir="out" data-port="${index}" data-part="${part.id}" style="top:${customPortTop(index, def.outputs)}%" aria-label="${escapeAttr(def.name)} output ${index + 1}" title="Output ${index + 1}"></button>`;
      }
      face = `
        <div class="node-glyph custom-glyph" aria-hidden="true">${customIcon()}</div>
        <div class="node-caption custom-caption">${escapeAttr(def.name)}</div>`;
    } else {
      ports += `<button class="port" type="button" data-dir="in" data-port="0" data-part="${part.id}" aria-label="Lamp input" title="Input"></button>`;
      face = `
        <div class="lamp-bulb" aria-hidden="true">${lampIcon()}</div>
        <div class="node-caption">Lamp</div>`;
    }

    return `<div class="node node-${kind}${selected ? ' is-selected' : ''}" role="group" tabindex="0" data-id="${part.id}" data-type="${part.type}" data-kind="${kind}"${inputs} style="left:${part.x}px;top:${part.y}px;width:${size.w}px;height:${size.h}px" aria-label="${escapeAttr(def.fullName)}">${face}${ports}</div>`;
  }

  function renderBoardNodes() {
    els.nodes.innerHTML = state.parts.map(nodeHTML).join('');
    evaluate();
    updateToolbar();
    updateEmptyState();
  }

  function evaluatePartOutputs(part, inputs) {
    const def = PARTS[part.type];
    if (def.kind === 'custom') return evaluateCustom(def, inputs);
    if (part.type === 'lamp') return [inputs[0] ? 1 : 0];
    return [def.eval(...inputs) ? 1 : 0];
  }

  function evaluateCustom(def, inputValues) {
    const parts = def.original.parts;
    const wires = def.original.wires;
    const vals = {};
    const extra = {};
    const toggleInputs = new Map();
    const externalInputs = new Map();
    def.inputPorts.forEach((port, index) => {
      const value = inputValues[index] ? 1 : 0;
      if (port.kind === 'toggle') toggleInputs.set(port.part, value);
      else externalInputs.set(`${port.part}:${port.port}`, value);
    });
    for (const part of parts) {
      if (part.type === 'toggle') {
        vals[part.id] = toggleInputs.has(part.id) ? toggleInputs.get(part.id) : (part.value ? 1 : 0);
      } else {
        vals[part.id] = 0;
      }
    }
    const outVal = (id, port = 0) => (port === 0 ? (vals[id] ? 1 : 0) : (extra[`${id}:${port}`] ? 1 : 0));
    const passes = Math.max(8, parts.length * 4);
    for (let pass = 0; pass < passes; pass += 1) {
      let changed = false;
      for (const part of parts) {
        if (part.type === 'toggle') continue;
        const pdef = PARTS[part.type];
        const inputs = [];
        for (let index = 0; index < pdef.inputs; index += 1) {
          const wire = wires.find((item) => item.to.part === part.id && item.to.port === index);
          if (wire) inputs.push(outVal(wire.from.part, wire.from.port));
          else if (externalInputs.has(`${part.id}:${index}`)) inputs.push(externalInputs.get(`${part.id}:${index}`));
          else inputs.push(0);
        }
        if (part.type === 'lamp') {
          const next = inputs[0] ? 1 : 0;
          if ((vals[part.id] ? 1 : 0) !== next) {
            vals[part.id] = next;
            changed = true;
          }
          continue;
        }
        const outs = evaluatePartOutputs(part, inputs);
        for (let port = 0; port < pdef.outputs; port += 1) {
          const next = outs[port] ? 1 : 0;
          if (port === 0) {
            if ((vals[part.id] ? 1 : 0) !== next) {
              vals[part.id] = next;
              changed = true;
            }
          } else {
            const key = `${part.id}:${port}`;
            if ((extra[key] ? 1 : 0) !== next) {
              extra[key] = next;
              changed = true;
            }
          }
        }
      }
      if (!changed) break;
    }
    return def.outputPorts.map((port) => {
      if (port.kind === 'lamp') return vals[port.part] ? 1 : 0;
      return outVal(port.part, port.port);
    });
  }

  function evaluate() {
    const values = {};
    const extraValues = {};
    for (const part of state.parts) {
      values[part.id] = part.type === 'toggle' ? (part.value ? 1 : 0) : 0;
    }
    const outVal = (id, port = 0) => (port === 0 ? (values[id] ? 1 : 0) : (extraValues[`${id}:${port}`] ? 1 : 0));

    const passes = Math.max(8, state.parts.length * 4);
    for (let pass = 0; pass < passes; pass += 1) {
      let changed = false;
      for (const part of state.parts) {
        if (part.type === 'toggle') continue;
        const def = PARTS[part.type];
        const inputs = [];
        for (let index = 0; index < def.inputs; index += 1) {
          const wire = wireInto(part.id, index);
          inputs.push(wire ? outVal(wire.from.part, wire.from.port) : 0);
        }
        if (part.type === 'lamp') {
          const next = inputs[0] ? 1 : 0;
          if (values[part.id] !== next) {
            values[part.id] = next;
            changed = true;
          }
          continue;
        }
        const outs = evaluatePartOutputs(part, inputs);
        for (let port = 0; port < def.outputs; port += 1) {
          const next = outs[port] ? 1 : 0;
          if (port === 0) {
            if (values[part.id] !== next) {
              values[part.id] = next;
              changed = true;
            }
          } else {
            const key = `${part.id}:${port}`;
            if ((extraValues[key] ? 1 : 0) !== next) {
              extraValues[key] = next;
              changed = true;
            }
          }
        }
      }
      if (!changed) break;
    }

    state.values = values;
    state.extraValues = extraValues;
    syncNodes();
    drawWires();
    syncInspectorLive();
    refreshTutorialState();
    refreshGuideState();
  }

  function syncNodes() {
    els.nodes.querySelectorAll('.node').forEach((nodeEl) => {
      const part = partById(nodeEl.dataset.id);
      if (!part) return;
      const def = PARTS[part.type];
      const kind = def.kind;
      const out = outputValue(part.id, 0);

      if (kind === 'gate') {
        nodeEl.classList.toggle('is-high', out === 1);
        const outPort = nodeEl.querySelector('.port[data-dir="out"]');
        if (outPort) outPort.classList.toggle('is-high', out === 1);
        nodeEl.querySelectorAll('.port[data-dir="in"]').forEach((portEl) => {
          const wire = wireInto(part.id, Number(portEl.dataset.port));
          portEl.classList.toggle('is-high', Boolean(wire && outputValue(wire.from.part, wire.from.port) === 1));
        });
        nodeEl.setAttribute('aria-label', `${def.fullName}. Output ${out}.`);
      } else if (kind === 'input') {
        const on = part.value === 1;
        nodeEl.classList.toggle('is-on', on);
        const label = nodeEl.querySelector('.toggle-state');
        if (label) label.textContent = on ? 'ON' : 'OFF';
        const outPort = nodeEl.querySelector('.port[data-dir="out"]');
        if (outPort) outPort.classList.toggle('is-high', on);
        nodeEl.setAttribute('aria-label', `Toggle switch, ${on ? 'ON' : 'OFF'}. Press Enter or Space to flip.`);
      } else if (kind === 'custom') {
        const outs = [];
        for (let index = 0; index < def.outputs; index += 1) outs.push(outputValue(part.id, index));
        nodeEl.classList.toggle('is-high', outs.some((value) => value === 1));
        nodeEl.querySelectorAll('.port[data-dir="out"]').forEach((portEl) => {
          portEl.classList.toggle('is-high', outs[Number(portEl.dataset.port)] === 1);
        });
        nodeEl.querySelectorAll('.port[data-dir="in"]').forEach((portEl) => {
          const wire = wireInto(part.id, Number(portEl.dataset.port));
          portEl.classList.toggle('is-high', Boolean(wire && outputValue(wire.from.part, wire.from.port) === 1));
        });
        nodeEl.setAttribute('aria-label', `${def.fullName}. Outputs ${outs.join(', ')}.`);
      } else {
        nodeEl.classList.toggle('is-lit', out === 1);
        const inPort = nodeEl.querySelector('.port[data-dir="in"]');
        if (inPort) inPort.classList.toggle('is-high', out === 1);
        nodeEl.setAttribute('aria-label', `Lamp, ${out === 1 ? 'lit' : 'dark'}.`);
      }
    });
  }

  function getPortPos(partId, dir, portIndex) {
    const nodeEl = els.nodes.querySelector(`.node[data-id="${partId}"]`);
    if (!nodeEl) return null;
    const portEl = nodeEl.querySelector(`.port[data-dir="${dir}"][data-port="${portIndex}"]`);
    if (!portEl) return null;
    // Ports use translateY(-50%), so the layout top is the visual center.
    // Add the node border (clientLeft/clientTop) to land on the true center.
    return {
      x: nodeEl.offsetLeft + nodeEl.clientLeft + portEl.offsetLeft + portEl.offsetWidth / 2,
      y: nodeEl.offsetTop + nodeEl.clientTop + portEl.offsetTop
    };
  }

  function wirePath(from, to) {
    const offset = clamp(Math.abs(to.x - from.x) * 0.55, 54, 220);
    return `M ${from.x.toFixed(1)} ${from.y.toFixed(1)} C ${(from.x + offset).toFixed(1)} ${from.y.toFixed(1)}, ${(to.x - offset).toFixed(1)} ${to.y.toFixed(1)}, ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
  }

  function drawWires() {
    let html = '';
    for (const wire of state.wires) {
      const from = getPortPos(wire.from.part, 'out', wire.from.port);
      const to = getPortPos(wire.to.part, 'in', wire.to.port);
      if (!from || !to) continue;
      const d = wirePath(from, to);
      const high = outputValue(wire.from.part, wire.from.port) === 1;
      const selected = isWireSelected(wire.id);
      const good = taskHighlight.wires.has(wire.id);
      html += `<g class="wire${high ? ' is-high' : ''}${selected ? ' is-selected' : ''}${good ? ' is-task-good' : ''}" data-wire-id="${wire.id}"><path class="wire-hit" d="${d}"></path><path class="wire-line" d="${d}"></path></g>`;
    }
    els.wireLayer.innerHTML = html;
  }

  function updateToolbar() {
    const partCount = state.parts.length;
    const wireCount = state.wires.length;
    els.stats.textContent = `${partCount} part${partCount === 1 ? '' : 's'} · ${wireCount} wire${wireCount === 1 ? '' : 's'}`;
    els.clearBtn.disabled = partCount === 0 && wireCount === 0;
    els.clearBtn.textContent = clearArmed ? 'Click again to clear' : 'Clear board';
    els.saveBtn.disabled = partCount === 0;
    els.zoomLabel.textContent = `${Math.round(state.view.scale * 100)}%`;
    if (els.undoBtn) els.undoBtn.disabled = undoStack.length === 0;
    if (els.redoBtn) els.redoBtn.disabled = redoStack.length === 0;
    if (els.tidyBtn) els.tidyBtn.disabled = partCount < 2;
  }

  function updateEmptyState() {
    els.emptyState.hidden = state.parts.length > 0;
  }

  /* ---------- View: pan, zoom, fit ---------- */

  function applyView() {
    const { x, y, scale } = state.view;
    els.world.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    els.board.style.setProperty('--grid-small', `${(24 * scale).toFixed(2)}px`);
    els.board.style.setProperty('--grid-large', `${(120 * scale).toFixed(2)}px`);
    els.board.style.setProperty('--grid-x', `${x.toFixed(2)}px`);
    els.board.style.setProperty('--grid-y', `${y.toFixed(2)}px`);
    els.zoomLabel.textContent = `${Math.round(scale * 100)}%`;
    if (state.tutorial.active) positionTutorial();
  }

  function boardRect() {
    return els.board.getBoundingClientRect();
  }

  function screenToWorld(clientX, clientY) {
    const rect = boardRect();
    return {
      x: (clientX - rect.left - state.view.x) / state.view.scale,
      y: (clientY - rect.top - state.view.y) / state.view.scale
    };
  }

  function visibleCenter() {
    const rect = boardRect();
    return screenToWorld(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  function zoomAt(clientX, clientY, factor) {
    const rect = boardRect();
    const oldScale = state.view.scale;
    const nextScale = clamp(oldScale * factor, MIN_SCALE, MAX_SCALE);
    if (nextScale === oldScale) return;
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const worldX = (px - state.view.x) / oldScale;
    const worldY = (py - state.view.y) / oldScale;
    state.view.scale = nextScale;
    state.view.x = px - worldX * nextScale;
    state.view.y = py - worldY * nextScale;
    applyView();
  }

  function zoomByButton(factor) {
    const rect = boardRect();
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, factor);
  }

  function fitView() {
    const rect = boardRect();
    if (state.parts.length === 0) {
      state.view = { x: 0, y: 0, scale: 1 };
      applyView();
      return;
    }

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const part of state.parts) {
      const size = sizeOf(part.type);
      minX = Math.min(minX, part.x);
      minY = Math.min(minY, part.y);
      maxX = Math.max(maxX, part.x + size.w);
      maxY = Math.max(maxY, part.y + size.h);
    }

    const contentW = maxX - minX;
    const contentH = maxY - minY;
    const pad = rect.width < 520 ? 48 : 84;
    const scale = clamp(Math.min((rect.width - pad * 2) / contentW, (rect.height - pad * 2) / contentH), MIN_SCALE, 1.15);
    state.view.scale = scale;
    state.view.x = (rect.width - contentW * scale) / 2 - minX * scale;
    state.view.y = (rect.height - contentH * scale) / 2 - minY * scale;
    applyView();
  }

  /* ---------- Inspector / Gate Guide ---------- */

  function liveStripInner(part) {
    if (!part) {
      return '<span class="live-strip-title"><i></i>Preview</span><span class="signal-pending">Select this part on the board to watch its signals.</span>';
    }
    const def = PARTS[part.type];
    const out = outputValue(part.id, 0);
    const bit = (value) => `<b class="signal-bit${value ? ' is-high' : ''}">${value}</b>`;
    let content = '';

    if (def.kind === 'custom') {
      const inputs = inputValuesFor(part);
      const inputLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
      const outputs = [];
      for (let index = 0; index < def.outputs; index += 1) outputs.push(outputValue(part.id, index));
      const inputPart = inputs.map((value, index) => `<span class="signal-pair">${inputLabels[index] || `IN ${index + 1}`} ${bit(value)}</span>`).join('');
      const outputPart = outputs.map((value, index) => `<span class="signal-pair">${def.outputs === 1 ? 'Y' : `Y${index + 1}`} ${bit(value)}</span>`).join('');
      if (inputPart && outputPart) content = `${inputPart}<span class="signal-arrow">→</span>${outputPart}`;
      else content = inputPart || outputPart || '<span class="signal-pending">No pins on this saved part.</span>';
    } else if (def.inputs === 0) {
      content = `<span class="signal-pair">OUT ${bit(out)}</span>`;
    } else {
      const inputs = inputValuesFor(part);
      const labels = def.inputs === 1 ? ['A'] : ['A', 'B'];
      if (part.type === 'lamp') {
        content = `<span class="signal-pair">IN ${bit(inputs[0])}</span>`;
      } else {
        content = inputs.map((value, index) => `<span class="signal-pair">${labels[index]} ${bit(value)}</span>`).join('');
        content += `<span class="signal-arrow">→</span><span class="signal-pair">Y ${bit(out)}</span>`;
      }
    }

    return `<span class="live-strip-title"><i></i>Live</span>${content}`;
  }

  function overviewHTML() {
    const rows = PART_ORDER.map((type) => {
      const def = PARTS[type];
      return `
        <button class="guide-row" type="button" data-guide="${type}">
          <span class="guide-row-icon" aria-hidden="true">${iconFor(type)}</span>
          <span class="guide-row-text">
            <span class="guide-row-name">${def.fullName}</span>
            <span class="guide-row-short">${def.tagline}</span>
          </span>
          <span class="guide-row-arrow" aria-hidden="true">→</span>
        </button>`;
    }).join('');

    return `
      <p class="guide-lead">A <strong>HIGH</strong> signal is 1 and turns things on. A <strong>LOW</strong> signal is 0. Parts pass signals from left to right.</p>
      <div class="mini-legend" aria-label="Signal colors">
        <span><i class="mini-dot mini-dot--high"></i>HIGH · amber</span>
        <span><i class="mini-dot mini-dot--low"></i>LOW · grey</span>
      </div>
      <h4 class="guide-list-title">Parts at a glance</h4>
      <div class="guide-rows">${rows}</div>
      <p class="guide-foot">Click a row for details, or select a part on the board to see its live signals.${state.parts.length === 0 ? '<br><button class="btn btn-ghost btn-small" type="button" data-action="load-starter">Load starter circuit</button>' : ''}</p>`;
  }

  function truthTableHTML(type, node, def) {
    const labels = def.inputs === 1 ? ['A'] : ['A', 'B'];
    const active = node ? inputValuesFor(node) : null;
    const rows = def.table.map((row) => {
      const inputs = row.slice(0, -1);
      const key = inputs.join('');
      const isActive = Boolean(active && inputs.every((value, index) => value === active[index]));
      return `<tr data-ins="${key}"${isActive ? ' class="is-active"' : ''}>${row.map((value) => `<td>${value}</td>`).join('')}</tr>`;
    }).join('');
    const heading = node ? 'Truth table · highlighted row is live' : 'Truth table';
    return `
      <div class="guide-section">
        <h4>${heading}</h4>
        <table class="truth-table">
          <thead><tr>${labels.map((label) => `<th>${label}</th>`).join('')}<th>Y</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  function customTruthTableHTML(def, node) {
    if (def.inputs === 0) return '';
    if (def.inputs > 4) {
      return `<div class="guide-section"><h4>Truth table</h4><p>This saved part has ${def.inputs} inputs. Truth tables are shown for saved parts with up to 4 inputs.</p></div>`;
    }
    const inputLabels = ['A', 'B', 'C', 'D'].slice(0, def.inputs);
    const outputLabels = def.outputs === 1 ? ['Y'] : Array.from({ length: def.outputs }, (_, index) => `Y${index + 1}`);
    const active = node ? inputValuesFor(node) : null;
    const rows = [];
    const total = 1 << def.inputs;
    for (let mask = 0; mask < total; mask += 1) {
      const inputs = [];
      for (let index = 0; index < def.inputs; index += 1) inputs.push((mask >> (def.inputs - 1 - index)) & 1);
      const outputs = evaluateCustom(def, inputs);
      const key = inputs.join('');
      const isActive = Boolean(active && inputs.every((value, index) => value === active[index]));
      rows.push(`<tr data-ins="${key}"${isActive ? ' class="is-active"' : ''}>${inputs.map((value) => `<td>${value}</td>`).join('')}${outputs.map((value) => `<td>${value ? 1 : 0}</td>`).join('')}</tr>`);
    }
    const heading = node ? 'Truth table · highlighted row is live' : 'Truth table';
    return `
      <div class="guide-section">
        <h4>${heading}</h4>
        <table class="truth-table">
          <thead><tr>${inputLabels.map((label) => `<th>${label}</th>`).join('')}${outputLabels.map((label) => `<th>${label}</th>`).join('')}</tr></thead>
          <tbody>${rows.join('')}</tbody>
        </table>
      </div>`;
  }

  function detailHTML(type, node) {
    const def = PARTS[type];
    if (def.kind === 'custom') {
      return `
        <div class="guide-hero">
          <div class="guide-icon" data-icon="custom" aria-hidden="true">${customIcon()}</div>
          <div>
            <h3>${escapeAttr(def.fullName)}</h3>
            <p>${def.tagline}</p>
          </div>
        </div>
        ${node ? `<div class="live-strip" id="liveStrip">${liveStripInner(node)}</div>` : ''}
        <div class="formula"><span>${def.formulaLabel}</span><code>${def.formula}</code></div>
        <div class="guide-section">
          <h4>What it does</h4>
          <p>${def.what}</p>
        </div>
        <div class="guide-section">
          <h4>Used for</h4>
          <ul class="guide-uses">${def.uses.map((use) => `<li>${use}</li>`).join('')}</ul>
        </div>
        ${customTruthTableHTML(def, node)}
        ${node ? '<button class="btn btn-primary guide-remove" type="button" data-action="expand-part">Expand to parts</button>' : ''}
        ${node ? '<button class="btn btn-danger-ghost guide-remove" type="button" data-action="remove-part">Remove this part</button>' : ''}`;
    }
    const fromOverview = !node;
    return `
      ${fromOverview ? '<button class="guide-back" type="button" data-action="back">← All parts</button>' : ''}
      <div class="guide-hero">
        <div class="guide-icon" data-icon="${type}" aria-hidden="true">${iconFor(type)}</div>
        <div>
          <h3>${def.fullName}</h3>
          <p>${def.tagline}</p>
        </div>
      </div>
      <div class="live-strip${node ? '' : ' is-preview'}" id="liveStrip">${liveStripInner(node)}</div>
      <div class="formula"><span>${def.formulaLabel}</span><code>${def.formula}</code></div>
      <div class="guide-section">
        <h4>What it does</h4>
        <p>${def.what}</p>
      </div>
      <div class="guide-section">
        <h4>Used for</h4>
        <ul class="guide-uses">${def.uses.map((use) => `<li>${use}</li>`).join('')}</ul>
      </div>
      ${def.table ? truthTableHTML(type, node, def) : ''}
      ${node ? '<button class="btn btn-danger-ghost guide-remove" type="button" data-action="remove-part">Remove this part</button>' : ''}`;
  }

  function wireDetailHTML(wire) {
    const from = partById(wire.from.part);
    const to = partById(wire.to.part);
    if (!from || !to) return overviewHTML();
    const high = outputValue(from.id, wire.from.port) === 1;
    const toDef = PARTS[to.type];
    const portLabel = toDef.inputs === 1 ? 'input' : (toDef.kind === 'custom' ? `input ${wire.to.port + 1}` : (wire.to.port === 0 ? 'input A' : 'input B'));
    return `
      <button class="guide-back" type="button" data-action="overview">← All parts</button>
      <div class="guide-hero">
        <div class="guide-icon" data-icon="wire" aria-hidden="true">${wireIcon()}</div>
        <div>
          <h3>Wire</h3>
          <p>Carries one signal from an output to an input.</p>
        </div>
      </div>
      <div class="live-strip" id="wireLiveStrip">
        <span class="live-strip-title"><i></i>Live</span>
        <span class="signal-pair">SIGNAL <b class="signal-bit${high ? ' is-high' : ''}">${high ? 1 : 0}</b></span>
      </div>
      <div class="guide-section">
        <h4>Connection</h4>
        <p>${PARTS[from.type].fullName} output → ${toDef.fullName} ${portLabel}</p>
      </div>
      <div class="guide-section">
        <h4>What it does</h4>
        <p>A wire passes the signal from an output dot to an input dot. Amber wires carry HIGH (1). Grey wires carry LOW (0). An input accepts one wire; an output can feed many inputs.</p>
      </div>
      <p class="wire-detail-note">Select the wire on the board and press Delete, or right-click it, to remove it.</p>
      <button class="btn btn-danger-ghost guide-remove" type="button" data-action="remove-wire">Delete this wire</button>`;
  }

  function renderInspector() {
    if (state.multi && (state.multi.parts.length || state.multi.wires.length)) {
      els.inspectorBody.innerHTML = multiDetailHTML();
      els.inspectorBody.scrollTop = 0;
      return;
    }
    const selected = state.selected;
    if (selected && selected.kind === 'part') {
      const part = partById(selected.id);
      if (part) {
        els.inspectorBody.innerHTML = detailHTML(part.type, part);
        els.inspectorBody.scrollTop = 0;
        return;
      }
    }
    if (selected && selected.kind === 'wire') {
      const wire = wireById(selected.id);
      if (wire) {
        els.inspectorBody.innerHTML = wireDetailHTML(wire);
        els.inspectorBody.scrollTop = 0;
        return;
      }
    }
    if (state.guideType && PARTS[state.guideType]) {
      els.inspectorBody.innerHTML = detailHTML(state.guideType, null);
    } else {
      els.inspectorBody.innerHTML = overviewHTML();
    }
    els.inspectorBody.scrollTop = 0;
  }

  function syncInspectorLive() {
    const strip = document.getElementById('liveStrip');
    if (strip) {
      const part = state.selected && state.selected.kind === 'part' ? partById(state.selected.id) : null;
      strip.innerHTML = liveStripInner(part);
      strip.classList.toggle('is-preview', !part);

              const table = els.inspectorBody.querySelector('.truth-table');
      if (table) {
        table.querySelectorAll('tbody tr').forEach((row) => row.classList.remove('is-active'));
        const def = part ? PARTS[part.type] : null;
        const hasTable = Boolean(def && (def.table || (def.kind === 'custom' && def.inputs >= 1 && def.inputs <= 4)));
        if (part && hasTable) {
          const key = inputValuesFor(part).join('');
          const liveRow = table.querySelector(`tbody tr[data-ins="${key}"]`);
          if (liveRow) liveRow.classList.add('is-active');
        }
        const heading = table.closest('.guide-section') && table.closest('.guide-section').querySelector('h4');
        if (heading) heading.textContent = part && hasTable ? 'Truth table · highlighted row is live' : 'Truth table';
      }
    }

    const wireStrip = document.getElementById('wireLiveStrip');
    if (wireStrip && state.selected && state.selected.kind === 'wire') {
      const wire = wireById(state.selected.id);
      if (wire) {
        const high = outputValue(wire.from.part, wire.from.port) === 1;
        wireStrip.innerHTML = `<span class="live-strip-title"><i></i>Live</span><span class="signal-pair">SIGNAL <b class="signal-bit${high ? ' is-high' : ''}">${high ? 1 : 0}</b></span>`;
      }
    }
  }

  function isCompact() {
    return window.matchMedia('(max-width: 820px)').matches;
  }

  function openInspector() {
    if (!isCompact()) return;
    els.inspector.classList.add('is-open');
  }

  function closeInspector() {
    els.inspector.classList.remove('is-open');
  }

  function maybeOpenInspector() {
    if (isCompact() && !state.tutorial.active) openInspector();
  }

  function previewGuide(type) {
    if (!PARTS[type] || hasSelection()) return;
    if (state.guideType === type) return;
    state.guideType = type;
    renderInspector();
  }

  /* ---------- Selection ---------- */

  const MULTI_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3.2 2.6"/><path d="m8.5 12.2 2.4 2.4 4.6-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function isPartSelected(id) {
    return Boolean((state.selected && state.selected.kind === 'part' && state.selected.id === id)
      || (state.multi && state.multi.parts.includes(id)));
  }

  function isWireSelected(id) {
    return Boolean((state.selected && state.selected.kind === 'wire' && state.selected.id === id)
      || (state.multi && state.multi.wires.includes(id)));
  }

  function hasSelection() {
    return Boolean(state.selected || (state.multi && (state.multi.parts.length || state.multi.wires.length)));
  }

  function updateSelectionClasses() {
    els.nodes.querySelectorAll('.node').forEach((nodeEl) => {
      nodeEl.classList.toggle('is-selected', isPartSelected(nodeEl.dataset.id));
    });
    els.wireLayer.querySelectorAll('.wire').forEach((wireEl) => {
      wireEl.classList.toggle('is-selected', isWireSelected(wireEl.dataset.wireId));
    });
  }

  function selectPart(id, options = {}) {
    const part = partById(id);
    if (!part) return;
    const open = options.open !== false;
    state.multi = null;
    state.selected = { kind: 'part', id };
    state.guideType = part.type;
    updateSelectionClasses();
    drawWires();
    renderInspector();
    if (open) maybeOpenInspector();
  }

  function selectWire(id, options = {}) {
    const wire = wireById(id);
    if (!wire) return;
    const open = options.open !== false;
    state.multi = null;
    state.selected = { kind: 'wire', id };
    updateSelectionClasses();
    drawWires();
    renderInspector();
    if (open) maybeOpenInspector();
  }

  function clearSelection(options = {}) {
    state.selected = null;
    state.multi = null;
    updateSelectionClasses();
    drawWires();
    renderInspector();
    if (options.closeInspector !== false && isCompact()) closeInspector();
  }

  function multiDetailHTML() {
    const partIds = state.multi.parts;
    const wireIds = state.multi.wires;
    const counts = {};
    for (const id of partIds) {
      const part = partById(id);
      if (!part) continue;
      const name = PARTS[part.type].fullName;
      counts[name] = (counts[name] || 0) + 1;
    }
    const summary = [];
    if (partIds.length) summary.push(`${partIds.length} part${partIds.length === 1 ? '' : 's'}`);
    if (wireIds.length) summary.push(`${wireIds.length} wire${wireIds.length === 1 ? '' : 's'}`);
    const list = Object.entries(counts).map(([name, count]) => `<li>${count} × ${name}</li>`).join('');
    return `
      <div class="guide-hero">
        <div class="guide-icon" data-icon="multi" aria-hidden="true">${MULTI_ICON}</div>
        <div>
          <h3>Selection</h3>
          <p>${summary.join(' and ')} selected.</p>
        </div>
      </div>
      <div class="guide-section">
        <h4>What you can do</h4>
        <p>Press Delete to remove every selected item. Press Ctrl+C to copy, Ctrl+V to paste, or Shift+D to duplicate. Click an empty spot on the board to clear the selection.</p>
      </div>
      <div class="selection-actions">
        <button class="btn btn-ghost btn-small" type="button" data-action="duplicate-selection">Duplicate</button>
        <button class="btn btn-ghost btn-small" type="button" data-action="copy-selection">Copy</button>
      </div>
      ${list ? `<div class="guide-section"><h4>Parts in this selection</h4><ul class="guide-uses">${list}</ul></div>` : ''}
      <div class="save-part-box">
        <h4>Save as a reusable part</h4>
        <p>Name this selection. It will appear in the Parts shelf as one part. You can expand it again later.</p>
        <div class="save-part-row">
          <input id="savePartName" class="save-part-input" type="text" maxlength="28" placeholder="Part name" aria-label="Saved part name" autocomplete="off">
          <button class="btn btn-primary btn-small" type="button" data-action="save-group">Save</button>
        </div>
      </div>
      <button class="btn btn-danger-ghost guide-remove" type="button" data-action="remove-selection">Remove selected</button>`;
  }

  function buildCustomDefinition(name, selectedParts) {
    const selectedIds = new Set(selectedParts.map((part) => part.id));
    const minX = Math.min(...selectedParts.map((part) => part.x));
    const minY = Math.min(...selectedParts.map((part) => part.y));
    const localId = new Map();
    const originalParts = selectedParts.map((part, index) => {
      const id = `p${index + 1}`;
      localId.set(part.id, id);
      return {
        id,
        type: part.type,
        x: Math.round(part.x - minX),
        y: Math.round(part.y - minY),
        value: part.type === 'toggle' && part.value === 1 ? 1 : 0
      };
    });
    const internalWires = state.wires.filter((wire) => selectedIds.has(wire.from.part) && selectedIds.has(wire.to.part));
    const originalWires = internalWires.map((wire, index) => ({
      id: `w${index + 1}`,
      from: { part: localId.get(wire.from.part), port: wire.from.port },
      to: { part: localId.get(wire.to.part), port: wire.to.port }
    }));
    const hasInternalOut = (partId, port) => internalWires.some((wire) => wire.from.part === partId && wire.from.port === port);
    const hasInternalIn = (partId, port) => internalWires.some((wire) => wire.to.part === partId && wire.to.port === port);
    const inputCandidates = [];
    const outputCandidates = [];
    for (const part of selectedParts) {
      const def = PARTS[part.type];
      const lid = localId.get(part.id);
      if (part.type === 'toggle') {
        inputCandidates.push({ kind: 'toggle', part: lid, sortY: part.y, sortX: part.x });
        continue;
      }
      if (part.type === 'lamp') {
        outputCandidates.push({ kind: 'lamp', part: lid, sortY: part.y, sortX: part.x });
        continue;
      }
      for (let index = 0; index < def.inputs; index += 1) {
        if (!hasInternalIn(part.id, index)) {
          inputCandidates.push({ kind: 'input', part: lid, port: index, sortY: part.y + index * 8, sortX: part.x });
        }
      }
      for (let index = 0; index < def.outputs; index += 1) {
        if (!hasInternalOut(part.id, index)) {
          outputCandidates.push({ kind: 'output', part: lid, port: index, sortY: part.y + index * 8, sortX: part.x });
        }
      }
    }
    const byPosition = (a, b) => (a.sortY - b.sortY) || (a.sortX - b.sortX);
    inputCandidates.sort(byPosition);
    outputCandidates.sort(byPosition);
    const inputPorts = inputCandidates.map(({ kind, part, port }) => (kind === 'toggle' ? { kind, part } : { kind, part, port }));
    const outputPorts = outputCandidates.map(({ kind, part, port }) => (kind === 'lamp' ? { kind, part } : { kind, part, port }));
    let type = `custom:${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
    while (PARTS[type]) type = `custom:${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
    return {
      type,
      name,
      fullName: name,
      kind: 'custom',
      inputs: inputPorts.length,
      outputs: outputPorts.length,
      short: `${inputPorts.length} in · ${outputPorts.length} out`,
      tagline: 'A saved part made from your selection.',
      formulaLabel: 'Saved part',
      formula: `${inputPorts.length} input${inputPorts.length === 1 ? '' : 's'} → ${outputPorts.length} output${outputPorts.length === 1 ? '' : 's'}`,
      what: `This is a saved part made from ${originalParts.length} part${originalParts.length === 1 ? '' : 's'}. It does the same thing as the circuit you saved.`,
      uses: ['Reusing a circuit you built.', 'Keeping a big design small on the board.'],
      custom: true,
      original: { parts: originalParts, wires: originalWires },
      inputPorts,
      outputPorts
    };
  }

  function saveSelectionAsPart(name) {
    const ids = state.multi
      ? state.multi.parts.slice()
      : (state.selected && state.selected.kind === 'part' ? [state.selected.id] : []);
    const selectedParts = ids.map(partById).filter(Boolean);
    if (selectedParts.length === 0) {
      showToast('Select at least one part to save.', 2200);
      return;
    }
    const cleanName = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 28);
    if (!cleanName) {
      showToast('Give this part a name first.', 2200);
      const input = document.getElementById('savePartName');
      if (input) input.focus();
      return;
    }
    const def = buildCustomDefinition(cleanName, selectedParts);
    const registered = def ? registerCustomDefinition(def, { addToLibrary: true, persist: true }) : null;
    if (!registered) {
      showToast('Could not save that selection.', 2400);
      return;
    }
    buildPalette();
    clearSelection();
    showToast(`Saved "${cleanName}" to the Parts shelf.`, 2800);
  }

  function addRawWire(from, to) {
    if (!from || !to) return null;
    const fromPart = partById(from.part);
    const toPart = partById(to.part);
    if (!fromPart || !toPart || fromPart.id === toPart.id) return null;
    const fromDef = PARTS[fromPart.type];
    const toDef = PARTS[toPart.type];
    if (!fromDef.outputs || !toDef.inputs) return null;
    if (from.port < 0 || from.port >= fromDef.outputs || to.port < 0 || to.port >= toDef.inputs) return null;
    if (wireInto(to.part, to.port)) return null;
    const wire = { id: `w${state.nextId++}`, from: { part: from.part, port: from.port }, to: { part: to.part, port: to.port } };
    state.wires.push(wire);
    return wire;
  }

  function expandCustomPart(partId) {
    const part = partById(partId);
    if (!part) return;
    const def = PARTS[part.type];
    if (!def || def.kind !== 'custom') return;
    pushUndo();
    resetClearButton();
    const incoming = state.wires.filter((wire) => wire.to.part === partId)
      .map((wire) => ({ from: { ...wire.from }, port: wire.to.port }));
    const outgoing = state.wires.filter((wire) => wire.from.part === partId)
      .map((wire) => ({ port: wire.from.port, to: { ...wire.to } }));
    state.parts = state.parts.filter((item) => item.id !== partId);
    state.wires = state.wires.filter((wire) => wire.from.part !== partId && wire.to.part !== partId);

    const idMap = new Map();
    for (const orig of def.original.parts) {
      const id = `p${state.nextId++}`;
      idMap.set(orig.id, id);
      state.parts.push({
        id,
        type: orig.type,
        x: Math.round(part.x + orig.x),
        y: Math.round(part.y + orig.y),
        value: orig.type === 'toggle' && orig.value === 1 ? 1 : 0
      });
    }

    const internalWires = [];
    for (const origWire of def.original.wires) {
      const fromId = idMap.get(origWire.from.part);
      const toId = idMap.get(origWire.to.part);
      if (!fromId || !toId) continue;
      const wire = {
        id: `w${state.nextId++}`,
        from: { part: fromId, port: origWire.from.port },
        to: { part: toId, port: origWire.to.port }
      };
      state.wires.push(wire);
      internalWires.push({ wire, localFrom: origWire.from.part, localTo: origWire.to.part, localToPort: origWire.to.port });
    }

    const replacedToggleIds = new Set();
    const lampDriverOverrides = new Map();
    for (const ext of incoming) {
      const mapping = def.inputPorts[ext.port];
      if (!mapping) continue;
      if (mapping.kind === 'input') {
        const targetId = idMap.get(mapping.part);
        if (targetId) addRawWire(ext.from, { part: targetId, port: mapping.port });
      } else if (mapping.kind === 'toggle') {
        const toggleId = idMap.get(mapping.part);
        if (!toggleId) continue;
        replacedToggleIds.add(toggleId);
        const driven = internalWires.filter((item) => item.localFrom === mapping.part);
        for (const item of driven) {
          state.wires = state.wires.filter((wire) => wire.id !== item.wire.id);
          addRawWire(ext.from, { part: item.wire.to.part, port: item.wire.to.port });
          const targetPart = partById(item.wire.to.part);
          if (targetPart && targetPart.type === 'lamp' && item.wire.to.port === 0) {
            lampDriverOverrides.set(item.localTo, ext.from);
          }
        }
      }
    }
    if (replacedToggleIds.size > 0) {
      state.parts = state.parts.filter((item) => !replacedToggleIds.has(item.id));
      state.wires = state.wires.filter((wire) => !replacedToggleIds.has(wire.from.part) && !replacedToggleIds.has(wire.to.part));
    }

    for (const ext of outgoing) {
      const mapping = def.outputPorts[ext.port];
      if (!mapping) continue;
      if (mapping.kind === 'output') {
        const sourceId = idMap.get(mapping.part);
        if (sourceId) addRawWire({ part: sourceId, port: mapping.port }, ext.to);
      } else if (mapping.kind === 'lamp') {
        const lampId = idMap.get(mapping.part);
        if (!lampId) continue;
        const driver = internalWires.find((item) => item.localTo === mapping.part && item.localToPort === 0
          && state.wires.some((wire) => wire.id === item.wire.id));
        if (driver) addRawWire({ part: driver.wire.from.part, port: driver.wire.from.port }, ext.to);
        else if (lampDriverOverrides.has(mapping.part)) addRawWire(lampDriverOverrides.get(mapping.part), ext.to);
      }
    }

    state.selected = null;
    state.multi = null;
    state.guideType = null;
    renderBoardNodes();
    renderInspector();
    if (isCompact()) closeInspector();
    if (state.tutorial.active) positionTutorial();
    showToast(`Expanded "${def.name}" into ${def.original.parts.length} part${def.original.parts.length === 1 ? '' : 's'}.`, 2600);
  }

  function selectedPartIds() {
    if (state.multi) return state.multi.parts.slice();
    if (state.selected && state.selected.kind === 'part') return [state.selected.id];
    return [];
  }

  function copySelection(showMessage = true) {
    const idSet = new Set(selectedPartIds());
    const parts = state.parts.filter((part) => idSet.has(part.id))
      .map((part) => ({ id: part.id, type: part.type, x: part.x, y: part.y, value: part.value ? 1 : 0 }));
    if (parts.length === 0) {
      if (showMessage) showToast('Select at least one part to copy.', 2000);
      return false;
    }
    const wires = state.wires.filter((wire) => idSet.has(wire.from.part) && idSet.has(wire.to.part))
      .map((wire) => ({ from: { ...wire.from }, to: { ...wire.to } }));
    clipboard = { parts, wires, pasteCount: 0 };
    if (showMessage) showToast(`Copied ${parts.length} part${parts.length === 1 ? '' : 's'}.`, 1800);
    return true;
  }

  function cutSelection() {
    if (!copySelection(false)) {
      showToast('Select at least one part to cut.', 2000);
      return;
    }
    const count = clipboard.parts.length;
    deleteSelected();
    showToast(`Cut ${count} part${count === 1 ? '' : 's'}.`, 1800);
  }

  function insertClonedCircuit(sourceParts, sourceWires, dx, dy, options = {}) {
    const idMap = new Map();
    const newPartIds = [];
    for (const part of sourceParts) {
      const id = `p${state.nextId++}`;
      idMap.set(part.id, id);
      newPartIds.push(id);
      state.parts.push({
        id,
        type: part.type,
        x: Math.round(part.x + dx),
        y: Math.round(part.y + dy),
        value: part.type === 'toggle' && part.value === 1 ? 1 : 0
      });
    }
    const newWireIds = [];
    for (const wire of sourceWires) {
      const fromId = idMap.get(wire.from.part);
      const toId = idMap.get(wire.to.part);
      if (!fromId || !toId) continue;
      const id = `w${state.nextId++}`;
      newWireIds.push(id);
      state.wires.push({ id, from: { part: fromId, port: wire.from.port }, to: { part: toId, port: wire.to.port } });
    }
    state.selected = null;
    state.multi = null;
    if (options.select !== false) {
      if (newPartIds.length === 1 && newWireIds.length === 0) {
        const part = partById(newPartIds[0]);
        state.selected = { kind: 'part', id: part.id };
        state.guideType = part.type;
      } else {
        state.multi = { parts: newPartIds, wires: newWireIds };
      }
    }
    resetClearButton();
    renderBoardNodes();
    renderInspector();
    if (options.select !== false) maybeOpenInspector();
    return { partIds: newPartIds, wireIds: newWireIds };
  }

  function pasteClipboard() {
    if (!clipboard || clipboard.parts.length === 0) {
      showToast('Nothing to paste. Copy a part first.', 2000);
      return;
    }
    pushUndo();
    clipboard.pasteCount += 1;
    const offset = 40 * clipboard.pasteCount;
    const result = insertClonedCircuit(clipboard.parts, clipboard.wires, offset, offset);
    showToast(`Pasted ${result.partIds.length} part${result.partIds.length === 1 ? '' : 's'}.`, 1800);
  }

  function duplicateSelection() {
    const idSet = new Set(selectedPartIds());
    const parts = state.parts.filter((part) => idSet.has(part.id))
      .map((part) => ({ id: part.id, type: part.type, x: part.x, y: part.y, value: part.value ? 1 : 0 }));
    if (parts.length === 0) {
      showToast('Select at least one part to duplicate.', 2000);
      return;
    }
    const wires = state.wires.filter((wire) => idSet.has(wire.from.part) && idSet.has(wire.to.part))
      .map((wire) => ({ from: { ...wire.from }, to: { ...wire.to } }));
    pushUndo();
    const result = insertClonedCircuit(parts, wires, 40, 40);
    showToast(`Duplicated ${result.partIds.length} part${result.partIds.length === 1 ? '' : 's'}.`, 1800);
  }

  function tidyLayout() {
    if (state.parts.length < 2) return;
    pushUndo();
    const byId = new Map(state.parts.map((part) => [part.id, part]));
    const depth = new Map(state.parts.map((part) => [part.id, 0]));
    const maxDepth = Math.max(0, state.parts.length - 1);
    for (let pass = 0; pass < state.parts.length; pass += 1) {
      let changed = false;
      for (const wire of state.wires) {
        if (!byId.has(wire.from.part) || !byId.has(wire.to.part)) continue;
        const next = Math.min(maxDepth, (depth.get(wire.from.part) || 0) + 1);
        if (next > (depth.get(wire.to.part) || 0)) {
          depth.set(wire.to.part, next);
          changed = true;
        }
      }
      if (!changed) break;
    }
    const columns = [];
    for (const part of state.parts) {
      const d = depth.get(part.id) || 0;
      if (!columns[d]) columns[d] = [];
      columns[d].push(part);
    }
    const activeCols = columns.filter(Boolean);
    for (const col of activeCols) col.sort((a, b) => (a.y - b.y) || (a.x - b.x));
    const gapX = 96;
    const gapY = 44;
    const colWidths = activeCols.map((col) => Math.max(...col.map((part) => sizeOf(part.type).w)));
    const colHeights = activeCols.map((col) => col.reduce((sum, part) => sum + sizeOf(part.type).h, 0) + gapY * Math.max(0, col.length - 1));
    const totalW = colWidths.reduce((sum, width) => sum + width, 0) + gapX * Math.max(0, activeCols.length - 1);
    const center = visibleCenter();
    let x = center.x - totalW / 2;
    activeCols.forEach((col, colIndex) => {
      const colW = colWidths[colIndex];
      let y = center.y - colHeights[colIndex] / 2;
      for (const part of col) {
        const size = sizeOf(part.type);
        part.x = Math.round(x + (colW - size.w) / 2);
        part.y = Math.round(y);
        y += size.h + gapY;
      }
      x += colW + gapX;
    });
    state.selected = null;
    state.multi = null;
    state.guideType = null;
    renderBoardNodes();
    renderInspector();
    fitView();
    showToast('Layout tidied.', 1800);
  }

  function hideSelectionBox() {
    if (els.selectionBox) els.selectionBox.hidden = true;
    els.board.classList.remove('is-box-selecting');
  }

  function cancelBoxSelect() {
    const box = state.boxSelect;
    if (!box) return;
    state.boxSelect = null;
    hideSelectionBox();
    if (box.moved) {
      state.multi = null;
      state.selected = null;
      updateSelectionClasses();
      drawWires();
      renderInspector();
      if (isCompact()) closeInspector();
    }
  }

  function updateBoxSelection() {
    const box = state.boxSelect;
    if (!box) return;
    const rect = boardRect();
    const x1 = clamp(Math.min(box.startX, box.curX) - rect.left, 0, rect.width);
    const y1 = clamp(Math.min(box.startY, box.curY) - rect.top, 0, rect.height);
    const x2 = clamp(Math.max(box.startX, box.curX) - rect.left, 0, rect.width);
    const y2 = clamp(Math.max(box.startY, box.curY) - rect.top, 0, rect.height);

    els.selectionBox.hidden = false;
    els.selectionBox.style.left = `${x1}px`;
    els.selectionBox.style.top = `${y1}px`;
    els.selectionBox.style.width = `${x2 - x1}px`;
    els.selectionBox.style.height = `${y2 - y1}px`;

    const topLeft = screenToWorld(rect.left + x1, rect.top + y1);
    const bottomRight = screenToWorld(rect.left + x2, rect.top + y2);
    const parts = [];
    for (const part of state.parts) {
      const size = sizeOf(part.type);
      if (part.x < bottomRight.x && part.x + size.w > topLeft.x
        && part.y < bottomRight.y && part.y + size.h > topLeft.y) {
        parts.push(part.id);
      }
    }

    const wires = [];
    els.wireLayer.querySelectorAll('.wire').forEach((wireEl) => {
      const path = wireEl.querySelector('.wire-line');
      if (!path) return;
      const length = path.getTotalLength();
      const steps = Math.max(8, Math.ceil(length / 12));
      for (let index = 0; index <= steps; index += 1) {
        const point = path.getPointAtLength((length * index) / steps);
        if (point.x >= topLeft.x && point.x <= bottomRight.x
          && point.y >= topLeft.y && point.y <= bottomRight.y) {
          wires.push(wireEl.dataset.wireId);
          break;
        }
      }
    });

    state.selected = null;
    state.multi = (parts.length || wires.length) ? { parts, wires } : null;
    updateSelectionClasses();

    const signature = `${parts.join(',')}|${wires.join(',')}`;
    if (box.signature !== signature) {
      box.signature = signature;
      renderInspector();
    }
  }

  /* ---------- Clear button arming ---------- */

  function resetClearButton() {
    clearArmed = false;
    if (clearTimer) {
      clearTimeout(clearTimer);
      clearTimer = null;
    }
    if (els.clearBtn) {
      els.clearBtn.textContent = 'Clear board';
      els.clearBtn.classList.remove('is-armed');
    }
  }

  /* ---------- Mutations ---------- */

  function showToast(message, duration = 2600) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('is-visible');
      toastTimer = null;
    }, duration);
  }

  function captureSnapshot() {
    return JSON.parse(JSON.stringify({
      parts: state.parts,
      wires: state.wires,
      nextId: state.nextId,
      view: { x: state.view.x, y: state.view.y, scale: state.view.scale }
    }));
  }

  function updateUndoButtons() {
    if (els.undoBtn) els.undoBtn.disabled = undoStack.length === 0;
    if (els.redoBtn) els.redoBtn.disabled = redoStack.length === 0;
    if (els.tidyBtn) els.tidyBtn.disabled = state.parts.length < 2;
  }

  function pushUndo() {
    undoStack.push(captureSnapshot());
    if (undoStack.length > UNDO_LIMIT) undoStack.shift();
    redoStack.length = 0;
    updateUndoButtons();
  }

  function restoreSnapshot(snapshot) {
    cancelWiring();
    resetClearButton();
    state.parts = JSON.parse(JSON.stringify(snapshot.parts));
    state.wires = JSON.parse(JSON.stringify(snapshot.wires));
    state.nextId = snapshot.nextId;
    if (snapshot.view) state.view = { x: snapshot.view.x, y: snapshot.view.y, scale: snapshot.view.scale };
    state.values = {};
    state.extraValues = {};
    state.selected = null;
    state.multi = null;
    state.boxSelect = null;
    hideSelectionBox();
    state.drag = null;
    state.pan = null;
    state.wiring = null;
    state.guideType = null;
    state.tutorial.focusId = null;
    applyView();
    renderBoardNodes();
    renderInspector();
    if (isCompact()) closeInspector();
    if (state.tutorial.active) positionTutorial();
    updateUndoButtons();
  }

  function undo() {
    if (undoStack.length === 0) return;
    redoStack.push(captureSnapshot());
    const snapshot = undoStack.pop();
    restoreSnapshot(snapshot);
    showToast('Undo.', 1200);
  }

  function redo() {
    if (redoStack.length === 0) return;
    undoStack.push(captureSnapshot());
    const snapshot = redoStack.pop();
    restoreSnapshot(snapshot);
    showToast('Redo.', 1200);
  }

  function addPart(type, x, y, options = {}) {
    if (!PARTS[type]) return null;
    if (!options.skipUndo) pushUndo();
    resetClearButton();
    state.multi = null;
    const part = {
      id: `p${state.nextId++}`,
      type,
      x: Math.round(x),
      y: Math.round(y),
      value: 0
    };
    state.parts.push(part);
    if (type === 'toggle' && state.tutorial.active) state.tutorial.focusId = part.id;
    if (options.select !== false) {
      state.selected = { kind: 'part', id: part.id };
      state.guideType = type;
    }
    renderBoardNodes();
    renderInspector();
    if (options.select !== false) maybeOpenInspector();
    return part;
  }

  function rectsOverlap(a, b, gap) {
    return !(a.x + a.w + gap <= b.x || b.x + b.w + gap <= a.x || a.y + a.h + gap <= b.y || b.y + b.h + gap <= a.y);
  }

  function addPartAtCenter(type, options = {}) {
    const rect = boardRect();
    const center = visibleCenter();
    const size = sizeOf(type);
    const scale = state.view.scale;
    const inTutorial = state.tutorial.active || options.tutorialLayout;
    const candidates = inTutorial
      ? [[-0.26, -0.2], [0.26, -0.2], [-0.26, 0.06], [0.26, 0.06], [0, -0.24], [0, 0.14]]
      : [[-0.1, -0.05], [0.1, -0.05], [-0.1, 0.12], [0.1, 0.12], [0, -0.18], [0, 0.18], [-0.26, -0.05], [0.26, -0.05]];

    for (const [fx, fy] of candidates) {
      const cx = center.x + (rect.width * fx) / scale;
      const cy = center.y + (rect.height * fy) / scale;
      const candidate = { x: Math.round(cx - size.w / 2), y: Math.round(cy - size.h / 2), w: size.w, h: size.h };
      const collides = state.parts.some((part) => {
        const partSize = sizeOf(part.type);
        return rectsOverlap(candidate, { x: part.x, y: part.y, w: partSize.w, h: partSize.h }, 26);
      });
      if (!collides) return addPart(type, candidate.x, candidate.y, options);
    }

    const step = (state.parts.length % 6) * 22;
    return addPart(type, center.x - size.w / 2 + step, center.y - size.h / 2 + step, options);
  }

  function removePart(id) {
    const part = partById(id);
    if (!part) return;
    pushUndo();
    resetClearButton();
    state.multi = null;
    state.parts = state.parts.filter((item) => item.id !== id);
    state.wires = state.wires.filter((wire) => wire.from.part !== id && wire.to.part !== id);
    if (state.selected && state.selected.kind === 'part' && state.selected.id === id) state.selected = null;
    if (state.selected && state.selected.kind === 'wire' && !wireById(state.selected.id)) state.selected = null;
    if (state.tutorial.focusId === id) state.tutorial.focusId = null;
    renderBoardNodes();
    renderInspector();
    if (isCompact() && !hasSelection()) closeInspector();
    if (state.tutorial.active) positionTutorial();
  }

  function removeWire(id) {
    const wire = wireById(id);
    if (!wire) return;
    pushUndo();
    resetClearButton();
    state.multi = null;
    state.wires = state.wires.filter((item) => item.id !== id);
    if (state.selected && state.selected.kind === 'wire' && state.selected.id === id) state.selected = null;
    renderBoardNodes();
    renderInspector();
    if (isCompact() && !hasSelection()) closeInspector();
  }

  function deleteSelected() {
    if (state.multi && (state.multi.parts.length || state.multi.wires.length)) {
      pushUndo();
      const partIds = new Set(state.multi.parts);
      const wireIds = new Set(state.multi.wires);
      const removedParts = state.parts.filter((part) => partIds.has(part.id));
      const removedWires = state.wires.filter((wire) => wireIds.has(wire.id)
        || partIds.has(wire.from.part) || partIds.has(wire.to.part));
      resetClearButton();
      state.parts = state.parts.filter((part) => !partIds.has(part.id));
      state.wires = state.wires.filter((wire) => !wireIds.has(wire.id)
        && !partIds.has(wire.from.part) && !partIds.has(wire.to.part));
      if (state.tutorial.focusId && partIds.has(state.tutorial.focusId)) state.tutorial.focusId = null;
      state.multi = null;
      state.selected = null;
      renderBoardNodes();
      renderInspector();
      if (isCompact()) closeInspector();
      if (state.tutorial.active) positionTutorial();
      const bits = [];
      if (removedParts.length) bits.push(`${removedParts.length} part${removedParts.length === 1 ? '' : 's'}`);
      if (removedWires.length) bits.push(`${removedWires.length} wire${removedWires.length === 1 ? '' : 's'}`);
      showToast(`Removed ${bits.join(' and ')}.`, 2200);
      return;
    }
    if (!state.selected) return;
    if (state.selected.kind === 'part') {
      const part = partById(state.selected.id);
      const name = part ? PARTS[part.type].fullName : 'Part';
      removePart(state.selected.id);
      showToast(`${name} removed.`, 1800);
    } else if (state.selected.kind === 'wire') {
      removeWire(state.selected.id);
      showToast('Wire removed.', 1800);
    }
  }

  function togglePart(id) {
    const part = partById(id);
    if (!part || part.type !== 'toggle') return;
    pushUndo();
    part.value = part.value ? 0 : 1;
    evaluate();
    if (state.tutorial.active) positionTutorial();
  }

  function connectParts(from, to) {
    const fromPart = partById(from.part);
    const toPart = partById(to.part);
    if (!fromPart || !toPart) return null;
    const fromDef = PARTS[fromPart.type];
    const toDef = PARTS[toPart.type];
    if (!fromDef.outputs || !toDef.inputs) return null;
    if (from.port < 0 || from.port >= fromDef.outputs || to.port < 0 || to.port >= toDef.inputs) return null;
    if (fromPart.id === toPart.id) return null;

    resetClearButton();

    const existing = wireInto(to.part, to.port);
    if (existing && existing.from.part === from.part && existing.from.port === from.port) {
      return existing;
    }

    pushUndo();
    let replaced = false;
    if (existing) {
      state.wires = state.wires.filter((wire) => wire.id !== existing.id);
      replaced = true;
    }

    const wire = {
      id: `w${state.nextId++}`,
      from: { part: from.part, port: from.port },
      to: { part: to.part, port: to.port }
    };
    state.wires.push(wire);

    state.multi = null;
    state.selected = { kind: 'part', id: toPart.id };
    state.guideType = toPart.type;
    renderBoardNodes();
    renderInspector();
    if (replaced) showToast('That input already had a wire. The new wire replaced it.', 3200);
    if (state.tutorial.active) positionTutorial();
    return wire;
  }

  function clearBoard(options = {}) {
    if (!options.skipUndo) pushUndo();
    state.parts = [];
    state.wires = [];
    state.nextId = 1;
    state.selected = null;
    state.multi = null;
    state.boxSelect = null;
    hideSelectionBox();
    state.guideType = null;
    state.values = {};
    state.extraValues = {};
    state.view = { x: 0, y: 0, scale: 1 };
    state.drag = null;
    state.pan = null;
    state.wiring = null;
    state.tutorial.focusId = null;
    resetClearButton();
    closeInspector();
    applyView();
    renderBoardNodes();
    renderInspector();
    if (!options.silent) showToast('Board cleared. A fresh bench.', 2200);
  }

  function loadStarter() {
    pushUndo();
    resetClearButton();
    closeInspector();
    const center = visibleCenter();
    const x0 = Math.round(center.x - 258);
    const y0 = Math.round(center.y - 128);

    state.parts = [
      { id: 'p1', type: 'toggle', x: x0, y: y0 + 15, value: 1 },
      { id: 'p2', type: 'toggle', x: x0, y: y0 + 118, value: 0 },
      { id: 'p3', type: 'and', x: x0 + 205, y: y0 + 68, value: 0 },
      { id: 'p4', type: 'lamp', x: x0 + 410, y: y0 + 60, value: 0 }
    ];
    state.wires = [
      { id: 'w1', from: { part: 'p1', port: 0 }, to: { part: 'p3', port: 0 } },
      { id: 'w2', from: { part: 'p2', port: 0 }, to: { part: 'p3', port: 1 } },
      { id: 'w3', from: { part: 'p3', port: 0 }, to: { part: 'p4', port: 0 } }
    ];
    state.nextId = 5;
    state.selected = { kind: 'part', id: 'p3' };
    state.multi = null;
    state.boxSelect = null;
    hideSelectionBox();
    state.guideType = 'and';
    state.values = {};
    state.extraValues = {};
    state.tutorial.focusId = state.tutorial.active ? 'p1' : null;

    fitView();
    renderBoardNodes();
    renderInspector();
    showToast('Starter loaded. Flip the lower switch to light the lamp.', 3600);
    refreshTutorialState();
    if (state.tutorial.active) positionTutorial();
  }

  /* ---------- Wiring pointer logic ---------- */

  function clearWireHints() {
    els.board.classList.remove('is-wiring');
    els.nodes.querySelectorAll('.port.is-compatible, .port.is-wire-target').forEach((portEl) => {
      portEl.classList.remove('is-compatible', 'is-wire-target');
    });
    els.tempWire.setAttribute('d', '');
  }

  function beginWiring(portEl, event) {
    const partId = portEl.dataset.part;
    if (!partById(partId)) return;
    const dir = portEl.dataset.dir;
    const portIndex = Number(portEl.dataset.port);
    const origin = getPortPos(partId, dir, portIndex);
    if (!origin) return;

    clearWireHints();
    state.wiring = {
      partId,
      dir,
      port: portIndex,
      origin,
      compatibleDir: dir === 'out' ? 'in' : 'out',
      target: null
    };
    els.board.classList.add('is-wiring');

    els.nodes.querySelectorAll('.port').forEach((candidate) => {
      const compatible = candidate.dataset.part !== partId && candidate.dataset.dir === state.wiring.compatibleDir;
      candidate.classList.toggle('is-compatible', compatible);
    });

    const pointerWorld = screenToWorld(event.clientX, event.clientY);
    updateTempWire(pointerWorld);
    updateWireTarget(event.clientX, event.clientY);
  }

  function updateTempWire(pointerWorld) {
    const wiring = state.wiring;
    if (!wiring) return;
    const d = wiring.dir === 'out'
      ? wirePath(wiring.origin, pointerWorld)
      : wirePath(pointerWorld, wiring.origin);
    els.tempWire.setAttribute('d', d);
  }

  function updateWireTarget(clientX, clientY) {
    const wiring = state.wiring;
    if (!wiring) return;
    if (wiring.target) {
      const oldEl = els.nodes.querySelector(`.port[data-part="${wiring.target.part}"][data-dir="${wiring.target.dir}"][data-port="${wiring.target.port}"]`);
      if (oldEl) oldEl.classList.remove('is-wire-target');
      wiring.target = null;
    }

    const under = document.elementFromPoint(clientX, clientY);
    const portEl = under && under.closest ? under.closest('.port') : null;
    if (!portEl) return;
    if (portEl.dataset.part === wiring.partId) return;
    if (portEl.dataset.dir !== wiring.compatibleDir) return;

    const target = {
      part: portEl.dataset.part,
      dir: portEl.dataset.dir,
      port: Number(portEl.dataset.port)
    };
    wiring.target = target;
    portEl.classList.add('is-wire-target');
  }

  function finishWiring() {
    const wiring = state.wiring;
    if (!wiring) return;
    const target = wiring.target;
    clearWireHints();
    state.wiring = null;
    if (!target) return;

    if (wiring.dir === 'out' && target.dir === 'in') {
      connectParts({ part: wiring.partId, port: wiring.port }, { part: target.part, port: target.port });
    } else if (wiring.dir === 'in' && target.dir === 'out') {
      connectParts({ part: target.part, port: target.port }, { part: wiring.partId, port: wiring.port });
    }
  }

  function cancelWiring() {
    if (!state.wiring) return;
    clearWireHints();
    state.wiring = null;
  }

  /* ---------- Tutorial definition ---------- */

  function flipTargetSelector() {
    const focusId = state.tutorial.focusId;
    if (focusId && els.nodes.querySelector(`.node[data-id="${focusId}"]`)) {
      return `.node[data-id="${focusId}"]`;
    }
    const firstToggle = state.parts.find((part) => part.type === 'toggle');
    if (firstToggle && els.nodes.querySelector(`.node[data-id="${firstToggle.id}"]`)) {
      return `.node[data-id="${firstToggle.id}"]`;
    }
    return '.palette .part-item[data-type="toggle"]';
  }

  function hasToggleToLampWire() {
    return state.wires.some((wire) => {
      const from = partById(wire.from.part);
      const to = partById(wire.to.part);
      return Boolean(from && to && from.type === 'toggle' && to.type === 'lamp');
    });
  }

  const TUTORIAL_STEPS = [
    {
      id: 'welcome',
      target: null,
      art: 'bolt',
      kicker: 'Welcome to Volt Lab',
      title: 'Build circuits. See them think.',
      body: 'Volt Lab is a sandbox for logic gates. Place switches, gates and lamps, then wire them together. Signals move through the wires, and every change shows up at once.',
      tip: 'No levels and no wrong answers. Try anything, then clear the board and start again.',
      next: 'Show me around'
    },
    {
      id: 'parts',
      target: '.palette',
      kicker: '1 of 7 · The parts shelf',
      title: 'Pick your building blocks.',
      body: 'The shelf on the left holds switches, gates and lamps. Click a part to drop it on the board, or drag it to a spot you choose.',
      tip: 'Hover any shelf item to preview what it does in the Gate Guide on the right.',
      next: 'Next'
    },
    {
      id: 'navigate',
      target: '#board',
      kicker: '2 of 7 · Move around',
      title: 'Make room for your ideas.',
      body: 'Drag an empty spot on the board to pan. Scroll to zoom, use − and +, or press Fit to bring every part back into view.',
      tip: 'Wires and parts stay connected when you move or zoom the view.',
      next: 'Next'
    },
    {
      id: 'addToggle',
      target: '.palette .part-item[data-type="toggle"]',
      kicker: '3 of 7 · Your turn',
      title: 'Add a switch.',
      body: 'Click Toggle on the shelf. It is your hand switch: OFF sends 0, and ON sends 1.',
      tip: 'You can also drag the Toggle onto the board.',
      auto: 'Add it for me',
      check: () => state.parts.some((part) => part.type === 'toggle')
    },
    {
      id: 'flip',
      target: flipTargetSelector,
      kicker: '4 of 7 · Your turn',
      title: 'Flip the switch.',
      body: 'Click the Toggle on the board to turn it ON. Its output dot now glows amber, because it sends a HIGH signal (1).',
      tip: 'Amber always means HIGH (1). Grey always means LOW (0).',
      auto: 'Flip it for me',
      check: () => state.parts.some((part) => part.type === 'toggle' && part.value === 1)
    },
    {
      id: 'addLamp',
      target: '.palette .part-item[data-type="lamp"]',
      kicker: '5 of 7 · Your turn',
      title: 'Add a lamp.',
      body: 'Click Lamp on the shelf. A lamp is an output: it glows when it gets a HIGH signal (1).',
      tip: 'Every circuit needs a way to show its result. A lamp is a simple choice.',
      auto: 'Add it for me',
      check: () => state.parts.some((part) => part.type === 'lamp')
    },
    {
      id: 'wire',
      target: '#board',
      kicker: '6 of 7 · Your turn',
      title: 'Connect switch to lamp.',
      body: 'Drag from the amber dot on the Toggle to the grey dot on the left of the Lamp. You can also drag in the other direction. The lamp lights as soon as the wire is connected.',
      tip: 'To change a wire, connect a different output to the same input. The new wire replaces the old one.',
      auto: 'Wire it for me',
      check: hasToggleToLampWire
    },
    {
      id: 'guide',
      target: '#inspector',
      kicker: '7 of 7 · Learn as you build',
      title: 'Meet the Gate Guide.',
      body: 'The Gate Guide explains every part. Select a part to see what it does, what it is used for, and its truth table. Live signal values update as you flip switches.',
      tip: 'Hover a shelf item to preview its guide before you place it.',
      next: 'Almost done'
    },
    {
      id: 'done',
      target: null,
      art: 'spark',
      kicker: 'Ready to build',
      title: 'Your bench is open.',
      body: 'Add more gates and test your ideas. A good first challenge: can you make a light that turns on only when Switch A AND Switch B are ON? That is an AND gate.',
      tip: 'Right-click a part or wire to remove it. Right-drag a box to select parts and wires. Use Save and Load to keep a circuit. Open Guide for tasks, Quiz me to test yourself, or Tutorial to see this tour again.',
      next: 'Start building'
    }
  ];

  function currentStep() {
    return TUTORIAL_STEPS[state.tutorial.step];
  }

  function tutorialTargetElement(step) {
    if (!step.target) return null;
    const selector = typeof step.target === 'function' ? step.target() : step.target;
    if (!selector) return null;
    return document.querySelector(selector);
  }

  function startTutorial() {
    if (quizState.active) closeQuiz();
    state.tutorial.active = true;
    state.tutorial.step = 0;
    state.tutorial.focusId = null;
    state.tutorial.doneCurrent = true;
    closeBuildGuide();
    els.tutorial.hidden = false;
    closeInspector();
    enterTutorialStep();
  }

  function closeTutorial() {
    markTutorialSeen();
    state.tutorial.active = false;
    els.tutorial.hidden = true;
    els.tutSpot.hidden = true;
    els.tutShade.hidden = true;
    closeInspector();
  }

  function enterTutorialStep() {
    const step = currentStep();
    state.tutorial.doneCurrent = step.check ? Boolean(step.check()) : true;

    const targetEl = tutorialTargetElement(step);
    if (targetEl && targetEl.closest('.palette-scroll')) {
      targetEl.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }

    if (step.id === 'guide') {
      if (!state.guideType) state.guideType = 'toggle';
      renderInspector();
      if (isCompact()) openInspector();
    }
    if (step.id === 'done' && isCompact()) closeInspector();

    renderTutorialStep();
    if (step.id === 'guide' && isCompact()) {
      setTimeout(positionTutorial, 280);
    }
  }

  function renderTutorialStep() {
    const step = currentStep();
    const index = state.tutorial.step;

    els.tutArt.hidden = !step.art;
    if (step.art) els.tutArt.innerHTML = step.art === 'spark' ? SPARK_ICON : BOLT_ICON;
    els.tutKicker.textContent = step.kicker;
    els.tutTitle.textContent = step.title;
    els.tutBody.textContent = step.body;

    els.tutTip.hidden = !step.tip;
    els.tutTipText.textContent = step.tip || '';

    els.tutDots.innerHTML = Array.from({ length: STEP_COUNT }, (_, dotIndex) => {
      const cls = dotIndex === index ? 'is-current' : (dotIndex < index ? 'is-done' : '');
      return `<i class="${cls}"></i>`;
    }).join('');

    renderTutorialControls();
    requestAnimationFrame(positionTutorial);
  }

  function renderTutorialControls() {
    const step = currentStep();
    const interactive = Boolean(step.check);
    const done = state.tutorial.doneCurrent;

    els.tutNext.disabled = interactive && !done;
    els.tutNext.textContent = interactive && !done ? 'Your turn' : (step.next || 'Next');

    els.tutAuto.hidden = !interactive || done;
    els.tutAuto.textContent = step.auto || 'Do it for me';
    els.tutAuto.disabled = false;

    els.tutStatus.hidden = !interactive;
    els.tutStatus.classList.toggle('is-done', done);
    const icon = els.tutStatus.querySelector('i');
    if (icon) icon.textContent = done ? '✓' : '';
    els.tutStatusText.textContent = done ? 'Nice work — step complete.' : 'Your turn. Try it on the board.';
  }

  function refreshTutorialState() {
    if (!state.tutorial.active) return;
    const step = currentStep();
    if (!step.check) return;
    const nowDone = Boolean(step.check());
    if (nowDone === state.tutorial.doneCurrent) return;
    state.tutorial.doneCurrent = nowDone;
    renderTutorialControls();
    requestAnimationFrame(positionTutorial);
  }

  function tutorialNext() {
    if (!state.tutorial.active) return;
    const step = currentStep();
    if (step.check && !state.tutorial.doneCurrent) return;
    if (state.tutorial.step >= TUTORIAL_STEPS.length - 1) {
      closeTutorial();
      showToast('Bench ready. Build something fun.', 2400);
      return;
    }
    state.tutorial.step += 1;
    enterTutorialStep();
  }

  function tutorialAuto() {
    if (!state.tutorial.active) return;
    const step = currentStep();
    if (!step.check) return;

    if (step.id === 'addToggle') {
      const existing = state.parts.find((part) => part.type === 'toggle');
      if (existing) {
        state.tutorial.focusId = existing.id;
        selectPart(existing.id, { open: false });
      } else {
        const toggle = addPartAtCenter('toggle', { tutorialLayout: true });
        if (toggle) state.tutorial.focusId = toggle.id;
      }
    } else if (step.id === 'flip') {
      const toggle = partById(state.tutorial.focusId) || state.parts.find((part) => part.type === 'toggle');
      if (toggle) {
        selectPart(toggle.id, { open: false });
        if (toggle.value !== 1) togglePart(toggle.id);
      }
    } else if (step.id === 'addLamp') {
      const existing = state.parts.find((part) => part.type === 'lamp');
      if (existing) {
        selectPart(existing.id, { open: false });
      } else {
        addPartAtCenter('lamp', { tutorialLayout: true });
      }
    } else if (step.id === 'wire') {
      let toggle = partById(state.tutorial.focusId) || state.parts.find((part) => part.type === 'toggle');
      if (!toggle) {
        toggle = addPartAtCenter('toggle', { tutorialLayout: true, select: false });
        if (toggle) state.tutorial.focusId = toggle.id;
      }
      let lamp = state.parts.find((part) => part.type === 'lamp');
      if (!lamp) lamp = addPartAtCenter('lamp', { tutorialLayout: true, select: false });
      if (toggle && lamp) {
        if (toggle.value !== 1) togglePart(toggle.id);
        connectParts({ part: toggle.id, port: 0 }, { part: lamp.id, port: 0 });
      }
    }

    refreshTutorialState();
    requestAnimationFrame(positionTutorial);
  }

  /* ---------- Tutorial spotlight and card placement ---------- */

  function positionTutorial() {
    if (!state.tutorial.active || els.tutorial.hidden) return;
    const step = currentStep();
    const targetEl = tutorialTargetElement(step);
    const card = els.tutCard;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 14;
    const gap = 16;

    if (!targetEl) {
      els.tutSpot.hidden = true;
      els.tutShade.hidden = false;
      card.classList.add('is-center');
      card.style.left = '';
      card.style.top = '';
      return;
    }

    const rect = targetEl.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) {
      els.tutSpot.hidden = true;
      els.tutShade.hidden = false;
      card.classList.add('is-center');
      card.style.left = '';
      card.style.top = '';
      return;
    }

    els.tutShade.hidden = true;
    els.tutSpot.hidden = false;
    card.classList.remove('is-center');

    const isPanel = Boolean(targetEl.closest('.palette') || targetEl.closest('.inspector'));
    const pad = isPanel ? 8 : 9;
    const spotLeft = clamp(rect.left - pad, 6, vw - 6);
    const spotTop = clamp(rect.top - pad, 6, vh - 6);
    const spotRight = clamp(rect.right + pad, 6, vw - 6);
    const spotBottom = clamp(rect.bottom + pad, 6, vh - 6);
    els.tutSpot.style.left = `${spotLeft}px`;
    els.tutSpot.style.top = `${spotTop}px`;
    els.tutSpot.style.width = `${Math.max(spotRight - spotLeft, 24)}px`;
    els.tutSpot.style.height = `${Math.max(spotBottom - spotTop, 24)}px`;

    const cw = card.offsetWidth;
    const ch = card.offsetHeight;
    const maxLeft = Math.max(margin, vw - cw - margin);
    const maxTop = Math.max(margin, vh - ch - margin);
    const centerTop = clamp(rect.top + (rect.height - ch) / 2, margin, maxTop);
    const centerLeft = clamp(rect.left + (rect.width - cw) / 2, margin, maxLeft);
    const isLarge = rect.width > vw * 0.55;

    let left = null;
    let top = null;

    if (isLarge) {
      const roomBelow = vh - rect.bottom;
      const roomAbove = rect.top;
      if (roomBelow >= ch + gap + margin && rect.height < vh * 0.45) {
        top = rect.bottom + gap;
        left = centerLeft;
      } else if (roomAbove >= ch + gap + margin && rect.height < vh * 0.45) {
        top = rect.top - gap - ch;
        left = centerLeft;
      } else {
        left = centerLeft;
        top = clamp(rect.bottom - ch - 18, margin, maxTop);
      }
    } else if (vw - rect.right >= cw + gap + margin) {
      left = rect.right + gap;
      top = centerTop;
    } else if (rect.left >= cw + gap + margin) {
      left = rect.left - gap - cw;
      top = centerTop;
    } else if (vh - rect.bottom >= ch + gap + margin) {
      left = centerLeft;
      top = rect.bottom + gap;
    } else if (rect.top >= ch + gap + margin) {
      left = centerLeft;
      top = rect.top - gap - ch;
    } else {
      const rightLeft = vw - margin - cw;
      const leftLeft = margin;
      if (rightLeft >= rect.right + gap) {
        left = rightLeft;
        top = centerTop;
      } else if (leftLeft + cw <= rect.left - gap) {
        left = leftLeft;
        top = centerTop;
      } else {
        const pinBottom = rect.top < vh / 2;
        left = centerLeft;
        top = pinBottom ? maxTop : margin;
      }
    }

    card.style.left = `${Math.round(clamp(left, margin, maxLeft))}px`;
    card.style.top = `${Math.round(clamp(top, margin, maxTop))}px`;
  }

  /* ---------- Event handlers ---------- */

  function onPaletteClick(event) {
    const item = event.target.closest('.part-item');
    if (!item) return;
    addPartAtCenter(item.dataset.type);
  }

  function onPaletteOver(event) {
    const item = event.target.closest('.part-item');
    if (!item) return;
    if (event.relatedTarget && item.contains(event.relatedTarget)) return;
    previewGuide(item.dataset.type);
  }

  function onPaletteFocus(event) {
    const item = event.target.closest('.part-item');
    if (item) previewGuide(item.dataset.type);
  }

  function onPaletteDragStart(event) {
    const item = event.target.closest('.part-item');
    if (!item) {
      event.preventDefault();
      return;
    }
    event.dataTransfer.setData('text/plain', item.dataset.type);
    event.dataTransfer.effectAllowed = 'copy';
    item.classList.add('is-dragging');
  }

  function onPaletteDragEnd() {
    els.paletteScroll.querySelectorAll('.part-item.is-dragging').forEach((item) => item.classList.remove('is-dragging'));
  }

  function onBoardDragOver(event) {
    if (!event.dataTransfer) return;
    const types = Array.from(event.dataTransfer.types || []);
    if (!types.includes('text/plain')) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  }

  function onBoardDrop(event) {
    event.preventDefault();
    const type = event.dataTransfer ? event.dataTransfer.getData('text/plain') : '';
    if (!PARTS[type]) return;
    const point = screenToWorld(event.clientX, event.clientY);
    const size = sizeOf(type);
    addPart(type, point.x - size.w / 2, point.y - size.h / 2);
  }

  function onNodesPointerDown(event) {
    if (event.button !== 0) return;
    const portEl = event.target.closest('.port');
    if (portEl) {
      event.preventDefault();
      event.stopPropagation();
      beginWiring(portEl, event);
      return;
    }
    const nodeEl = event.target.closest('.node');
    if (!nodeEl) return;
    const part = partById(nodeEl.dataset.id);
    if (!part) return;

    event.preventDefault();
    state.drag = {
      id: part.id,
      startX: event.clientX,
      startY: event.clientY,
      origX: part.x,
      origY: part.y,
      moved: false,
      nodeEl
    };
    selectPart(part.id, { open: false });
  }

  function onNodesKeyDown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (event.target.closest('.port')) return;
    const nodeEl = event.target.closest('.node');
    if (!nodeEl) return;
    const part = partById(nodeEl.dataset.id);
    if (!part) return;
    event.preventDefault();
    selectPart(part.id, { open: false });
    if (part.type === 'toggle') togglePart(part.id);
    if (isCompact() && !state.tutorial.active) openInspector();
  }

  function onBoardPointerDown(event) {
    if (event.button === 2) {
      state.suppressContextMenuUntil = 0;
      state.boxSelect = {
        startX: event.clientX,
        startY: event.clientY,
        curX: event.clientX,
        curY: event.clientY,
        moved: false,
        pointerId: event.pointerId,
        signature: undefined
      };
      return;
    }
    if (event.button !== 0) return;

    const wireEl = event.target.closest('.wire');
    if (wireEl) {
      event.preventDefault();
      event.stopPropagation();
      selectWire(wireEl.dataset.wireId);
      return;
    }

    if (event.target.closest('.node, .port, .empty-state button, .toast')) return;

    event.preventDefault();
    state.pan = {
      startX: event.clientX,
      startY: event.clientY,
      origX: state.view.x,
      origY: state.view.y,
      moved: false
    };
  }

  function onBoardWheel(event) {
    event.preventDefault();
    let delta = event.deltaY;
    if (event.deltaMode === 1) delta *= 16;
    if (event.deltaMode === 2) delta *= 360;
    const factor = Math.exp(-delta * 0.0014);
    zoomAt(event.clientX, event.clientY, factor);
  }

  function onWindowPointerMove(event) {
    if (state.boxSelect) {
      const box = state.boxSelect;
      box.curX = event.clientX;
      box.curY = event.clientY;
      const dx = box.curX - box.startX;
      const dy = box.curY - box.startY;
      if (!box.moved && Math.hypot(dx, dy) > 4) {
        box.moved = true;
        state.selected = null;
        state.multi = null;
        els.board.classList.add('is-box-selecting');
      }
      if (box.moved) updateBoxSelection();
      return;
    }

    if (state.wiring) {
      updateTempWire(screenToWorld(event.clientX, event.clientY));
      updateWireTarget(event.clientX, event.clientY);
      return;
    }

    if (state.drag) {
      const dx = event.clientX - state.drag.startX;
      const dy = event.clientY - state.drag.startY;
      if (!state.drag.moved && Math.hypot(dx, dy) > 3) {
        state.drag.moved = true;
        pushUndo();
        state.drag.nodeEl.classList.add('is-dragging');
      }
      if (state.drag.moved) {
        const part = partById(state.drag.id);
        if (!part) return;
        part.x = Math.round(state.drag.origX + dx / state.view.scale);
        part.y = Math.round(state.drag.origY + dy / state.view.scale);
        state.drag.nodeEl.style.left = `${part.x}px`;
        state.drag.nodeEl.style.top = `${part.y}px`;
        drawWires();
        if (state.tutorial.active) positionTutorial();
      }
      return;
    }

    if (state.pan) {
      const dx = event.clientX - state.pan.startX;
      const dy = event.clientY - state.pan.startY;
      if (!state.pan.moved && Math.hypot(dx, dy) > 3) {
        state.pan.moved = true;
        els.board.classList.add('is-panning');
      }
      if (state.pan.moved) {
        state.view.x = state.pan.origX + dx;
        state.view.y = state.pan.origY + dy;
        applyView();
      }
    }
  }

  function onWindowPointerUp() {
    if (state.boxSelect) {
      const box = state.boxSelect;
      state.boxSelect = null;
      hideSelectionBox();
      if (box.moved) state.suppressContextMenuUntil = performance.now() + 350;
      return;
    }

    if (state.wiring) {
      finishWiring();
      return;
    }

    if (state.drag) {
      const drag = state.drag;
      state.drag = null;
      drag.nodeEl.classList.remove('is-dragging');
      const part = partById(drag.id);
      if (!drag.moved && part) {
        if (part.type === 'toggle') togglePart(part.id);
        if (isCompact() && !state.tutorial.active) openInspector();
      }
      if (state.tutorial.active) positionTutorial();
      return;
    }

    if (state.pan) {
      const pan = state.pan;
      state.pan = null;
      els.board.classList.remove('is-panning');
      if (!pan.moved) clearSelection();
    }
  }

  function onKeyDown(event) {
    if (quizState.active) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeQuiz();
      }
      return;
    }
    const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || (event.target && event.target.isContentEditable);

    if (event.key === 'Escape') {
      if (state.boxSelect) {
        cancelBoxSelect();
        return;
      }
      if (isBuildGuideOpen()) {
        closeBuildGuide();
        return;
      }
      if (state.wiring) {
        cancelWiring();
        return;
      }
      if (hasSelection()) {
        clearSelection();
        return;
      }
      if (isCompact() && els.inspector.classList.contains('is-open')) closeInspector();
      return;
    }

    if (typing) return;
    const mod = event.ctrlKey || event.metaKey;
    if (mod && !event.altKey) {
      const key = event.key.toLowerCase();
      if (key === 'z') {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
        return;
      }
      if (key === 'y') {
        event.preventDefault();
        redo();
        return;
      }
      if (key === 'c') {
        event.preventDefault();
        copySelection();
        return;
      }
      if (key === 'x') {
        event.preventDefault();
        cutSelection();
        return;
      }
      if (key === 'v') {
        event.preventDefault();
        pasteClipboard();
        return;
      }
      if (key === 'd') {
        event.preventDefault();
        duplicateSelection();
        return;
      }
    }
    if (event.shiftKey && !mod && !event.altKey && event.key.toLowerCase() === 'd') {
      event.preventDefault();
      duplicateSelection();
      return;
    }
    if (event.key === 'Delete' || event.key === 'Backspace') {
      if (!hasSelection()) return;
      event.preventDefault();
      deleteSelected();
    }
  }

  function onBoardContextMenu(event) {
    event.preventDefault();
    if (performance.now() < state.suppressContextMenuUntil) return;
    const nodeEl = event.target.closest('.node');
    const wireEl = event.target.closest('.wire');
    if (nodeEl) {
      if (event.target.closest('.port')) return;
      const part = partById(nodeEl.dataset.id);
      const name = part ? PARTS[part.type].fullName : 'Part';
      removePart(nodeEl.dataset.id);
      showToast(`${name} removed.`, 1800);
      return;
    }
    if (wireEl) {
      removeWire(wireEl.dataset.wireId);
      showToast('Wire removed.', 1800);
    }
  }

  function onInspectorClick(event) {
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
      const action = actionEl.dataset.action;
      if (action === 'back') {
        state.guideType = null;
        renderInspector();
      } else if (action === 'overview') {
        state.selected = null;
        state.multi = null;
        state.guideType = null;
        updateSelectionClasses();
        drawWires();
        renderInspector();
      } else if (action === 'remove-selection') {
        deleteSelected();
      } else if (action === 'copy-selection') {
        copySelection();
      } else if (action === 'duplicate-selection') {
        duplicateSelection();
      } else if (action === 'save-group') {
        const input = document.getElementById('savePartName');
        saveSelectionAsPart(input ? input.value : '');
      } else if (action === 'expand-part') {
        if (state.selected && state.selected.kind === 'part') expandCustomPart(state.selected.id);
      } else if (action === 'remove-part') {
        if (state.selected && state.selected.kind === 'part') {
          const part = partById(state.selected.id);
          const name = part ? PARTS[part.type].fullName : 'Part';
          removePart(state.selected.id);
          showToast(`${name} removed.`, 1800);
        }
      } else if (action === 'remove-wire') {
        if (state.selected && state.selected.kind === 'wire') {
          removeWire(state.selected.id);
          showToast('Wire removed.', 1800);
        }
      } else if (action === 'load-starter') {
        loadStarter();
      }
      return;
    }

    const guideRow = event.target.closest('[data-guide]');
    if (guideRow) {
      state.selected = null;
      state.multi = null;
      updateSelectionClasses();
      drawWires();
      state.guideType = guideRow.dataset.guide;
      renderInspector();
      maybeOpenInspector();
    }
  }

  function onInspectorKeyDown(event) {
    if (event.key !== 'Enter') return;
    if (event.target && event.target.id === 'savePartName') {
      event.preventDefault();
      saveSelectionAsPart(event.target.value);
    }
  }

  function onResize() {
    const wasCompact = state.compact;
    state.compact = isCompact();
    if (wasCompact !== state.compact && !state.compact) closeInspector();
    if (state.tutorial.active) positionTutorial();
  }

  /* ---------- Save and load circuits ---------- */

  const CIRCUIT_FILE_TYPES = [{
    description: 'Volt Lab circuit',
    accept: { 'application/json': ['.json'] }
  }];

  function friendlyError(message) {
    const error = new Error(message);
    error.userMessage = message;
    return error;
  }

  function shortFileName(name) {
    const text = String(name || 'circuit file');
    return text.length > 34 ? `${text.slice(0, 31)}…` : text;
  }

  function serializeCircuit() {
    return JSON.stringify({
      app: 'Volt Lab',
      version: 1,
      savedAt: new Date().toISOString(),
      parts: state.parts.map((part) => ({
        id: part.id,
        type: part.type,
        x: Math.round(part.x),
        y: Math.round(part.y),
        value: part.type === 'toggle' && part.value === 1 ? 1 : 0
      })),
      wires: state.wires.map((wire) => ({
        from: { part: wire.from.part, port: wire.from.port },
        to: { part: wire.to.part, port: wire.to.port }
      })),
      customParts: collectCustomDefinitions(state.parts)
    }, null, 2);
  }

  function parseCircuit(text) {
    let data;
    try {
      data = JSON.parse(text);
    } catch (error) {
      throw friendlyError('That file is not valid JSON.');
    }

    if (!data || typeof data !== 'object' || !Array.isArray(data.parts) || !Array.isArray(data.wires)) {
      throw friendlyError('That file is not a Volt Lab circuit.');
    }
    if (data.parts.length > 300 || data.wires.length > 900) {
      throw friendlyError('That circuit is too large to load.');
    }

    if (Array.isArray(data.customParts)) {
      for (const rawDef of data.customParts) {
        registerCustomDefinition(rawDef, { addToLibrary: false, persist: false });
      }
    }

    const idMap = new Map();
    const parts = [];
    data.parts.forEach((raw, index) => {
      if (!raw || typeof raw !== 'object' || typeof raw.type !== 'string' || !Object.prototype.hasOwnProperty.call(PARTS, raw.type)) {
        throw friendlyError(`Part ${index + 1} has a type that Volt Lab does not know.`);
      }
      if (!Number.isFinite(raw.x) || !Number.isFinite(raw.y)) {
        throw friendlyError(`Part ${index + 1} has an invalid position.`);
      }
      const id = `p${index + 1}`;
      if (typeof raw.id === 'string' || typeof raw.id === 'number') idMap.set(String(raw.id), id);
      const isOn = raw.type === 'toggle' && (raw.value === 1 || raw.value === true || raw.value === '1');
      parts.push({
        id,
        type: raw.type,
        x: clamp(Math.round(raw.x), -20000, 20000),
        y: clamp(Math.round(raw.y), -20000, 20000),
        value: isOn ? 1 : 0
      });
    });

    const byId = new Map(parts.map((part) => [part.id, part]));
    const wires = [];
    const usedInputs = new Set();
    for (const raw of data.wires) {
      if (!raw || typeof raw !== 'object' || !raw.from || !raw.to) continue;
      const fromId = idMap.get(String(raw.from.part));
      const toId = idMap.get(String(raw.to.part));
      if (!fromId || !toId || fromId === toId) continue;
      const fromPart = byId.get(fromId);
      const toPart = byId.get(toId);
      const fromDef = PARTS[fromPart.type];
      const toDef = PARTS[toPart.type];
      const fromPort = Number(raw.from.port);
      const toPort = Number(raw.to.port);
      if (!fromDef.outputs || !toDef.inputs) continue;
      if (!Number.isInteger(fromPort) || fromPort < 0 || fromPort >= fromDef.outputs) continue;
      if (!Number.isInteger(toPort) || toPort < 0 || toPort >= toDef.inputs) continue;
      const inputKey = `${toId}:${toPort}`;
      if (usedInputs.has(inputKey)) continue;
      usedInputs.add(inputKey);
      wires.push({ id: `w${wires.length + 1}`, from: { part: fromId, port: fromPort }, to: { part: toId, port: toPort } });
    }

    return { parts, wires, nextId: Math.max(parts.length, wires.length) + 1, customDefs: collectCustomDefinitions(parts) };
  }

  function applyLoadedCircuit(circuit, name) {
    pushUndo();
    cancelWiring();
    if (state.tutorial.active) closeTutorial();
    closeBuildGuide();
    resetClearButton();
    state.parts = circuit.parts;
    state.wires = circuit.wires;
    state.nextId = circuit.nextId;
    state.values = {};
    state.extraValues = {};
    if (Array.isArray(circuit.customDefs) && circuit.customDefs.length > 0) {
      let libraryChanged = false;
      for (const def of circuit.customDefs) {
        if (!savedGroups.some((item) => item.type === def.type)) {
          savedGroups.push(def);
          libraryChanged = true;
        }
      }
      if (libraryChanged) {
        persistSavedLibrary();
        buildPalette();
      }
    }
    state.selected = null;
    state.multi = null;
    state.boxSelect = null;
    hideSelectionBox();
    state.guideType = null;
    state.drag = null;
    state.pan = null;
    state.wiring = null;
    state.tutorial.focusId = null;
    closeInspector();
    guideAnnouncements = false;
    fitView();
    renderBoardNodes();
    guideAnnouncements = true;
    renderInspector();
    const message = circuit.parts.length > 0
      ? `Loaded ${shortFileName(name)}.`
      : `Loaded ${shortFileName(name)}. It has no parts.`;
    showToast(message, 2800);
  }

  function downloadCircuit(json, fileName) {
    try {
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast('Saved to your Downloads folder.', 3000);
    } catch (error) {
      showToast('Could not save the circuit. Try a different browser.', 3200);
    }
  }

  async function saveCircuitToFile() {
    if (state.parts.length === 0) {
      showToast('Add at least one part before saving.', 2200);
      return;
    }
    const json = serializeCircuit();
    const fileName = 'volt-lab-circuit.json';

    if (typeof window.showSaveFilePicker === 'function') {
      try {
        const handle = await window.showSaveFilePicker({ suggestedName: fileName, types: CIRCUIT_FILE_TYPES });
        const writable = await handle.createWritable();
        await writable.write(json);
        await writable.close();
        showToast(`Saved to ${shortFileName(handle.name || fileName)} in the folder you chose.`, 3000);
        return;
      } catch (error) {
        if (error && error.name === 'AbortError') return;
        // The picker can be blocked in some browsers. Fall back to a download.
      }
    }

    downloadCircuit(json, fileName);
  }

  async function readCircuitFile(file) {
    if (!file) return;
    try {
      const text = await file.text();
      const circuit = parseCircuit(text);
      applyLoadedCircuit(circuit, file.name || 'circuit file');
    } catch (error) {
      const message = error && error.userMessage
        ? error.userMessage
        : 'Could not load that file. Choose a Volt Lab JSON file.';
      showToast(message, 3400);
    }
  }

  async function loadCircuitFromFile() {
    if (typeof window.showOpenFilePicker === 'function') {
      try {
        const handles = await window.showOpenFilePicker({ multiple: false, types: CIRCUIT_FILE_TYPES });
        const handle = handles && handles[0];
        if (!handle) return;
        const file = await handle.getFile();
        await readCircuitFile(file);
      } catch (error) {
        if (error && error.name === 'AbortError') return;
        showToast('Could not open that file. Choose a Volt Lab JSON file.', 3400);
      }
      return;
    }

    els.loadFileInput.value = '';
    els.loadFileInput.click();
  }

  function onLoadInputChange() {
    const file = els.loadFileInput.files && els.loadFileInput.files[0];
    readCircuitFile(file);
  }

  /* ---------- Build guide (tasks) ---------- */

  const GOAL_CHECK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const GOAL_CHEVRON_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function connectedInputCount(part) {
    const def = PARTS[part.type];
    let count = 0;
    for (let index = 0; index < def.inputs; index += 1) {
      if (wireInto(part.id, index)) count += 1;
    }
    return count;
  }

  function firstLightDone() {
    return state.parts.some((lamp) => {
      if (lamp.type !== 'lamp' || state.values[lamp.id] !== 1) return false;
      const wire = wireInto(lamp.id, 0);
      if (!wire) return false;
      const source = partById(wire.from.part);
      return Boolean(source && source.type === 'toggle');
    });
  }

  function gatePowersLitLamp(gateId) {
    const queue = [gateId];
    const visited = new Set([gateId]);
    while (queue.length > 0) {
      const id = queue.shift();
      for (const wire of state.wires) {
        if (wire.from.part !== id) continue;
        const target = partById(wire.to.part);
        if (!target) continue;
        if (target.type === 'lamp') {
          if (state.values[target.id] === 1) return true;
          continue;
        }
        if (!visited.has(target.id)) {
          visited.add(target.id);
          queue.push(target.id);
        }
      }
    }
    return false;
  }

  function gateTaskDone(type, inputsNeeded) {
    return state.parts.some((part) => part.type === type
      && state.values[part.id] === 1
      && connectedInputCount(part) >= inputsNeeded
      && gatePowersLitLamp(part.id));
  }

  // A small pure simulation, used to test combo tasks against every input combination.
  function simulateCircuit(toggleValues) {
    const values = {};
    const extraValues = {};
    for (const part of state.parts) {
      if (part.type === 'toggle') {
        values[part.id] = Object.prototype.hasOwnProperty.call(toggleValues, part.id)
          ? toggleValues[part.id]
          : (part.value ? 1 : 0);
      } else {
        values[part.id] = 0;
      }
    }
    const outVal = (id, port = 0) => (port === 0 ? (values[id] ? 1 : 0) : (extraValues[`${id}:${port}`] ? 1 : 0));

    const passes = Math.max(8, state.parts.length * 4);
    for (let pass = 0; pass < passes; pass += 1) {
      let changed = false;
      for (const part of state.parts) {
        if (part.type === 'toggle') continue;
        const def = PARTS[part.type];
        const inputs = [];
        for (let index = 0; index < def.inputs; index += 1) {
          const wire = wireInto(part.id, index);
          inputs.push(wire ? outVal(wire.from.part, wire.from.port) : 0);
        }
        if (part.type === 'lamp') {
          const next = inputs[0] ? 1 : 0;
          if (values[part.id] !== next) {
            values[part.id] = next;
            changed = true;
          }
          continue;
        }
        const outs = evaluatePartOutputs(part, inputs);
        for (let port = 0; port < def.outputs; port += 1) {
          const next = outs[port] ? 1 : 0;
          if (port === 0) {
            if (values[part.id] !== next) {
              values[part.id] = next;
              changed = true;
            }
          } else {
            const key = `${part.id}:${port}`;
            if ((extraValues[key] ? 1 : 0) !== next) {
              extraValues[key] = next;
              changed = true;
            }
          }
        }
      }
      if (!changed) break;
    }
    return values;
  }

  // Collect the gates and switches that feed a lamp.
  function lampInputCone(lampId) {
    const gateCounts = {};
    const toggleSet = new Set();
    const seen = new Set([lampId]);
    const queue = [lampId];

    while (queue.length > 0) {
      const id = queue.shift();
      for (const wire of state.wires) {
        if (wire.to.part !== id) continue;
        const source = partById(wire.from.part);
        if (!source) continue;
        if (source.type === 'toggle') {
          toggleSet.add(source.id);
          continue;
        }
        if (seen.has(source.id)) continue;
        seen.add(source.id);
        if (PARTS[source.type].kind === 'gate') gateCounts[source.type] = (gateCounts[source.type] || 0) + 1;
        queue.push(source.id);
      }
    }

    const toggleIds = state.parts
      .filter((part) => part.type === 'toggle' && toggleSet.has(part.id))
      .map((part) => part.id);
    return { gateCounts, toggleIds };
  }

  function lampMatchesTable(lampId, toggleIds, expected) {
    if (toggleIds.length < 1 || toggleIds.length > 2) return false;
    const combos = toggleIds.length === 1 ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
    for (let index = 0; index < combos.length; index += 1) {
      const overrides = {};
      toggleIds.forEach((id, toggleIndex) => {
        overrides[id] = combos[index][toggleIndex];
      });
      const values = simulateCircuit(overrides);
      if ((values[lampId] ? 1 : 0) !== expected[index]) return false;
    }
    return true;
  }

  function nandGateDone(expected, minNand, toggleCount) {
    return state.parts.some((lamp) => {
      if (lamp.type !== 'lamp') return false;
      const cone = lampInputCone(lamp.id);
      if (cone.toggleIds.length !== toggleCount) return false;
      const types = Object.keys(cone.gateCounts);
      if (types.some((type) => type !== 'nand')) return false;
      if ((cone.gateCounts.nand || 0) < minNand) return false;
      return lampMatchesTable(lamp.id, cone.toggleIds, expected);
    });
  }

  function notFromNandDone() {
    return nandGateDone([1, 0], 1, 1);
  }

  function andFromNandDone() {
    return nandGateDone([0, 0, 0, 1], 2, 2);
  }

  function orFromNandDone() {
    return nandGateDone([0, 1, 1, 1], 3, 2);
  }

  function xorFromNandDone() {
    return nandGateDone([0, 1, 1, 0], 4, 2);
  }

  function xnorFromNandDone() {
    return nandGateDone([1, 0, 0, 1], 5, 2);
  }

  function xorFromPartsDone() {
    const allowed = ['or', 'and', 'not'];
    return state.parts.some((lamp) => {
      if (lamp.type !== 'lamp') return false;
      const cone = lampInputCone(lamp.id);
      if (cone.toggleIds.length !== 2) return false;
      const types = Object.keys(cone.gateCounts);
      if (types.some((type) => !allowed.includes(type))) return false;
      if ((cone.gateCounts.and || 0) < 2 || !(cone.gateCounts.or || 0) || !(cone.gateCounts.not || 0)) return false;
      return lampMatchesTable(lamp.id, cone.toggleIds, [0, 1, 1, 0]);
    });
  }

  const BUILD_GOALS = [
    {
      id: 'first-light',
      tag: 'Starter',
      title: 'First light',
      brief: 'Make a lamp glow with one switch.',
      hint: 'One switch, one lamp, one wire. Find the path that turns the lamp on.',
      spoiler: 'Add a Toggle and a Lamp. Wire the Toggle output to the Lamp input. Turn the Toggle ON.',
      check: firstLightDone,
      template: {
        roles: [{ key: 't', type: 'toggle' }, { key: 'l', type: 'lamp' }],
        edges: [{ from: 't', to: 'l' }]
      }
    },
    {
      id: 'and-gate',
      tag: 'Gate',
      title: 'AND gate',
      brief: 'Light a lamp only when both switches are ON.',
      hint: 'Both switches must agree before the lamp turns on.',
      spoiler: 'Add 2 Toggles, 1 AND gate, and 1 Lamp. Wire each Toggle to one input of the AND gate. Wire the AND output to the Lamp. Turn both switches ON.',
      check: () => gateTaskDone('and', 2),
      template: {
        roles: [{ key: 't1', type: 'toggle' }, { key: 't2', type: 'toggle' }, { key: 'g', type: 'and' }, { key: 'l', type: 'lamp' }],
        edges: [{ from: 't1', to: 'g' }, { from: 't2', to: 'g' }, { from: 'g', to: 'l' }]
      }
    },
    {
      id: 'or-gate',
      tag: 'Gate',
      title: 'OR gate',
      brief: 'Let either switch light the lamp.',
      hint: 'Either switch should be enough to light the lamp.',
      spoiler: 'Add 2 Toggles, 1 OR gate, and 1 Lamp. Wire each Toggle to one input of the OR gate. Wire the OR output to the Lamp. Turn on just one switch.',
      check: () => gateTaskDone('or', 2),
      template: {
        roles: [{ key: 't1', type: 'toggle' }, { key: 't2', type: 'toggle' }, { key: 'g', type: 'or' }, { key: 'l', type: 'lamp' }],
        edges: [{ from: 't1', to: 'g' }, { from: 't2', to: 'g' }, { from: 'g', to: 'l' }]
      }
    },
    {
      id: 'not-gate',
      tag: 'Gate',
      title: 'NOT gate',
      brief: 'Make a lamp glow while its switch is OFF.',
      hint: 'The lamp should do the opposite of the switch.',
      spoiler: 'Add 1 Toggle, 1 NOT gate, and 1 Lamp. Wire the Toggle to the NOT input. Wire the NOT output to the Lamp. Leave the Toggle OFF.',
      check: () => gateTaskDone('not', 1),
      template: {
        roles: [{ key: 't', type: 'toggle' }, { key: 'g', type: 'not' }, { key: 'l', type: 'lamp' }],
        edges: [{ from: 't', to: 'g' }, { from: 'g', to: 'l' }]
      }
    },
    {
      id: 'xor-gate',
      tag: 'Gate',
      title: 'XOR gate',
      brief: 'Light the lamp when exactly one switch is ON.',
      hint: 'The lamp should turn on only when the switches disagree.',
      spoiler: 'Add 2 Toggles, 1 XOR gate, and 1 Lamp. Wire each Toggle to one input of the XOR gate. Wire the XOR output to the Lamp. Test with one switch ON, then both ON.',
      check: () => gateTaskDone('xor', 2),
      template: {
        roles: [{ key: 't1', type: 'toggle' }, { key: 't2', type: 'toggle' }, { key: 'g', type: 'xor' }, { key: 'l', type: 'lamp' }],
        edges: [{ from: 't1', to: 'g' }, { from: 't2', to: 'g' }, { from: 'g', to: 'l' }]
      }
    },
    {
      id: 'not-from-nand',
      tag: 'NAND',
      title: 'NOT from NAND',
      brief: 'Build NOT using only NAND gates.',
      hint: 'One NAND can act like a NOT if you feed it the same signal twice.',
      spoiler: 'Add 1 Toggle, 1 NAND gate, and 1 Lamp. Wire the Toggle to both inputs of the NAND. Wire the NAND output to the Lamp. Test with the Toggle OFF and ON.',
      check: notFromNandDone,
      template: {
        roles: [{ key: 't', type: 'toggle' }, { key: 'n', type: 'nand' }, { key: 'l', type: 'lamp' }],
        edges: [{ from: 't', to: 'n' }, { from: 't', to: 'n' }, { from: 'n', to: 'l' }]
      }
    },
    {
      id: 'and-from-nand',
      tag: 'NAND',
      title: 'AND from NAND',
      brief: 'Build AND using only NAND gates.',
      hint: 'Two NANDs can make AND. One can flip the result of the other.',
      spoiler: 'Add 2 Toggles, 2 NAND gates, and 1 Lamp. Wire both Toggles to the first NAND. Wire the first NAND output to both inputs of the second NAND. Wire the second NAND to the Lamp. Test all four switch combinations.',
      check: andFromNandDone,
      template: {
        roles: [{ key: 't1', type: 'toggle' }, { key: 't2', type: 'toggle' }, { key: 'n1', type: 'nand' }, { key: 'n2', type: 'nand' }, { key: 'l', type: 'lamp' }],
        edges: [{ from: 't1', to: 'n1' }, { from: 't2', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'l' }]
      }
    },
    {
      id: 'or-from-nand',
      tag: 'NAND',
      title: 'OR from NAND',
      brief: 'Build OR using only NAND gates.',
      hint: 'Three NANDs can make OR. Two can flip the switches first.',
      spoiler: 'Add 2 Toggles, 3 NAND gates, and 1 Lamp. Wire both inputs of the first NAND to Toggle A. Wire both inputs of the second NAND to Toggle B. Wire both outputs to the third NAND. Wire the third NAND to the Lamp. Test all four combinations.',
      check: orFromNandDone,
      template: {
        roles: [{ key: 't1', type: 'toggle' }, { key: 't2', type: 'toggle' }, { key: 'n1', type: 'nand' }, { key: 'n2', type: 'nand' }, { key: 'n3', type: 'nand' }, { key: 'l', type: 'lamp' }],
        edges: [{ from: 't1', to: 'n1' }, { from: 't1', to: 'n1' }, { from: 't2', to: 'n2' }, { from: 't2', to: 'n2' }, { from: 'n1', to: 'n3' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'l' }]
      }
    },
    {
      id: 'xor-from-nand',
      tag: 'NAND',
      title: 'XOR from NAND',
      brief: 'Build XOR using only NAND gates.',
      hint: 'Four NANDs can make XOR. Start with a NAND of both switches, then split the signal.',
      spoiler: 'Add 2 Toggles, 4 NAND gates, and 1 Lamp. Wire both Toggles to the first NAND. Wire its output to one input of the second and third NANDs. Wire Toggle A to the second NAND and Toggle B to the third. Wire the second and third outputs to the fourth NAND. Wire the fourth NAND to the Lamp.',
      check: xorFromNandDone,
      template: {
        roles: [{ key: 't1', type: 'toggle' }, { key: 't2', type: 'toggle' }, { key: 'n1', type: 'nand' }, { key: 'n2', type: 'nand' }, { key: 'n3', type: 'nand' }, { key: 'n4', type: 'nand' }, { key: 'l', type: 'lamp' }],
        edges: [{ from: 't1', to: 'n1' }, { from: 't2', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n1', to: 'n3' }, { from: 't1', to: 'n2' }, { from: 't2', to: 'n3' }, { from: 'n2', to: 'n4' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'l' }]
      }
    },
    {
      id: 'xnor-from-nand',
      tag: 'NAND',
      title: 'XNOR from NAND',
      brief: 'Build XNOR using only NAND gates.',
      hint: 'Five NANDs can make XNOR. Start with XOR, then flip its output.',
      spoiler: 'Build XOR from four NANDs. Add a fifth NAND. Wire both inputs of the fifth NAND to the XOR output. Wire the fifth NAND to the Lamp.',
      check: xnorFromNandDone,
      template: {
        roles: [{ key: 't1', type: 'toggle' }, { key: 't2', type: 'toggle' }, { key: 'n1', type: 'nand' }, { key: 'n2', type: 'nand' }, { key: 'n3', type: 'nand' }, { key: 'n4', type: 'nand' }, { key: 'n5', type: 'nand' }, { key: 'l', type: 'lamp' }],
        edges: [{ from: 't1', to: 'n1' }, { from: 't2', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n1', to: 'n3' }, { from: 't1', to: 'n2' }, { from: 't2', to: 'n3' }, { from: 'n2', to: 'n4' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }, { from: 'n4', to: 'n5' }, { from: 'n5', to: 'l' }]
      }
    },
    {
      id: 'xor-from-parts',
      tag: 'Combo',
      title: 'XOR from OR + AND + NOT',
      brief: 'Build XOR without using an XOR gate.',
      hint: 'XOR is true when the switches are different. One path can check "at least one", another can check "both".',
      spoiler: 'Add 2 Toggles, 1 OR gate, 2 AND gates, 1 NOT gate, and 1 Lamp. Wire both Toggles to the OR gate and to the first AND gate. Wire the first AND gate to the NOT gate. Wire the OR gate and the NOT gate to the second AND gate. Wire the second AND gate to the Lamp. Test all four switch combinations.',
      check: xorFromPartsDone,
      template: {
        roles: [{ key: 't1', type: 'toggle' }, { key: 't2', type: 'toggle' }, { key: 'o', type: 'or' }, { key: 'a1', type: 'and' }, { key: 'not', type: 'not' }, { key: 'a2', type: 'and' }, { key: 'l', type: 'lamp' }],
        edges: [{ from: 't1', to: 'o' }, { from: 't2', to: 'o' }, { from: 't1', to: 'a1' }, { from: 't2', to: 'a1' }, { from: 'a1', to: 'not' }, { from: 'o', to: 'a2' }, { from: 'not', to: 'a2' }, { from: 'a2', to: 'l' }]
      }
    }
  ];

  function computeTaskHighlight(goal) {
    const empty = { parts: new Set(), wires: new Set() };
    if (!goal || !goal.template) return empty;
    const { roles, edges } = goal.template;
    const roleByKey = {};
    const roleGroups = {};
    const roleNeighborTypes = {};
    const roleDegree = {};
    for (const role of roles) {
      roleByKey[role.key] = role;
      roleGroups[role.key] = [];
      roleNeighborTypes[role.key] = new Set();
      roleDegree[role.key] = 0;
    }
    const groupMap = new Map();
    for (const edge of edges) {
      const key = `${edge.from}>${edge.to}`;
      if (!groupMap.has(key)) groupMap.set(key, { from: edge.from, to: edge.to, count: 0 });
      groupMap.get(key).count += 1;
      roleDegree[edge.from] += 1;
      roleDegree[edge.to] += 1;
      roleNeighborTypes[edge.from].add(roleByKey[edge.to].type);
      roleNeighborTypes[edge.to].add(roleByKey[edge.from].type);
    }
    const groups = Array.from(groupMap.values());
    groups.forEach((group, index) => {
      roleGroups[group.from].push(index);
      roleGroups[group.to].push(index);
    });

    const wiresByPair = new Map();
    const wireCountByPart = new Map();
    const neighborTypesByPart = new Map();
    const partsByType = new Map();
    for (const part of state.parts) {
      if (!partsByType.has(part.type)) partsByType.set(part.type, []);
      partsByType.get(part.type).push(part);
    }
    for (const wire of state.wires) {
      const from = partById(wire.from.part);
      const to = partById(wire.to.part);
      if (!from || !to) continue;
      const key = `${from.id}>${to.id}`;
      if (!wiresByPair.has(key)) wiresByPair.set(key, []);
      wiresByPair.get(key).push(wire);
      wireCountByPart.set(from.id, (wireCountByPart.get(from.id) || 0) + 1);
      wireCountByPart.set(to.id, (wireCountByPart.get(to.id) || 0) + 1);
      if (!neighborTypesByPart.has(from.id)) neighborTypesByPart.set(from.id, new Set());
      if (!neighborTypesByPart.has(to.id)) neighborTypesByPart.set(to.id, new Set());
      neighborTypesByPart.get(from.id).add(to.type);
      neighborTypesByPart.get(to.id).add(from.type);
    }

    const candidates = {};
    for (const role of roles) {
      const list = [];
      const neighborTypes = roleNeighborTypes[role.key];
      for (const part of partsByType.get(role.type) || []) {
        const types = neighborTypesByPart.get(part.id);
        if (!types) continue;
        let relevant = false;
        for (const type of types) {
          if (neighborTypes.has(type)) { relevant = true; break; }
        }
        if (relevant) list.push(part.id);
      }
      list.sort((a, b) => (wireCountByPart.get(b) || 0) - (wireCountByPart.get(a) || 0));
      candidates[role.key] = list;
    }

    const orderedRoles = roles.slice().sort((a, b) => (roleDegree[b.key] - roleDegree[a.key])
      || (candidates[a.key].length - candidates[b.key].length));

    let best = { score: -1, wireIds: [], partIds: [] };
    let visited = 0;
    const MAX_VISITED = 80000;
    const assigned = {};
    const usedParts = new Set();
    const skipped = new Set();

    function evaluateCurrent() {
      let matchedCount = 0;
      const matchedWireIds = [];
      const groupActual = new Array(groups.length).fill(0);
      for (let gi = 0; gi < groups.length; gi += 1) {
        const group = groups[gi];
        const fromId = assigned[group.from];
        const toId = assigned[group.to];
        if (!fromId || !toId) continue;
        const wires = wiresByPair.get(`${fromId}>${toId}`);
        if (!wires || wires.length === 0) continue;
        const maxIn = PARTS[roleByKey[group.to].type].inputs;
        const valid = [];
        for (const wire of wires) {
          if (wire.from.port !== 0) continue;
          if (wire.to.port < 0 || wire.to.port >= maxIn) continue;
          valid.push(wire);
        }
        groupActual[gi] = valid.length;
        const take = Math.min(group.count, valid.length);
        matchedCount += take;
        for (let i = 0; i < take; i += 1) matchedWireIds.push(valid[i].id);
      }

      const completedPartIds = [];
      for (const role of roles) {
        const partId = assigned[role.key];
        if (!partId) continue;
        const incidentGroups = roleGroups[role.key];
        if (incidentGroups.length > 0 && incidentGroups.every((gi) => groupActual[gi] >= groups[gi].count)) {
          completedPartIds.push(partId);
        }
      }

      const assignedCount = Object.keys(assigned).length;
      const score = matchedCount * 100 + completedPartIds.length * 10 + assignedCount;
      if (score > best.score) {
        best = { score, wireIds: matchedWireIds, partIds: completedPartIds };
      }

      let upperEdges = 0;
      for (let gi = 0; gi < groups.length; gi += 1) {
        const group = groups[gi];
        if (skipped.has(group.from) || skipped.has(group.to)) continue;
        if (assigned[group.from] && assigned[group.to]) {
          upperEdges += Math.min(group.count, groupActual[gi]);
        } else {
          upperEdges += group.count;
        }
      }
      return upperEdges * 100 + roles.length * 10 + roles.length;
    }

    function search(index) {
      if (visited >= MAX_VISITED) return;
      visited += 1;
      const upperScore = evaluateCurrent();
      if (upperScore <= best.score) return;
      if (index >= orderedRoles.length) return;
      const role = orderedRoles[index];
      for (const partId of candidates[role.key]) {
        if (usedParts.has(partId)) continue;
        usedParts.add(partId);
        assigned[role.key] = partId;
        search(index + 1);
        delete assigned[role.key];
        usedParts.delete(partId);
        if (visited >= MAX_VISITED) return;
      }
      skipped.add(role.key);
      search(index + 1);
      skipped.delete(role.key);
    }

    search(0);
    return { parts: new Set(best.partIds), wires: new Set(best.wireIds) };
  }

  function refreshTaskHighlight() {
    const goal = guideSelectedId
      ? BUILD_GOALS.find((item) => item.id === guideSelectedId)
      : null;
    taskHighlight = goal ? computeTaskHighlight(goal) : { parts: new Set(), wires: new Set() };
    els.nodes.querySelectorAll('.node').forEach((nodeEl) => {
      nodeEl.classList.toggle('is-task-good', taskHighlight.parts.has(nodeEl.dataset.id));
    });
    els.wireLayer.querySelectorAll('.wire').forEach((wireEl) => {
      wireEl.classList.toggle('is-task-good', taskHighlight.wires.has(wireEl.dataset.wireId));
    });
  }

  function isBuildGuideOpen() {
    return Boolean(els.buildGuidePanel && !els.buildGuidePanel.hidden);
  }

  function loadGuideProgress() {
    try {
      const raw = window.localStorage.getItem(GUIDE_PROGRESS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const doneIds = Array.isArray(parsed)
        ? parsed
        : (parsed && typeof parsed === 'object' ? Object.keys(parsed).filter((id) => parsed[id]) : []);
      for (const id of doneIds) {
        if (typeof id === 'string' && BUILD_GOALS.some((goal) => goal.id === id)) guideDoneState[id] = true;
      }
    } catch (error) {
      // Ignore unreadable saved progress.
    }
  }

  function saveGuideProgress() {
    try {
      const doneIds = BUILD_GOALS.filter((goal) => guideDoneState[goal.id]).map((goal) => goal.id);
      window.localStorage.setItem(GUIDE_PROGRESS_KEY, JSON.stringify(doneIds));
    } catch (error) {
      // Ignore storage errors.
    }
  }

  function hasSeenTutorial() {
    try {
      return window.localStorage.getItem(TUTORIAL_SEEN_KEY) === '1';
    } catch (error) {
      return false;
    }
  }

  function markTutorialSeen() {
    try {
      window.localStorage.setItem(TUTORIAL_SEEN_KEY, '1');
    } catch (error) {
      // Ignore storage errors.
    }
  }

  function refreshGuideState() {
    const newlyDone = [];
    for (const goal of BUILD_GOALS) {
      if (guideDoneState[goal.id] || !guideAnnouncements) continue;
      if (!goal.check()) continue;
      guideDoneState[goal.id] = true;
      if (guideInitialized) newlyDone.push(goal.title);
    }
    guideInitialized = true;

    if (newlyDone.length > 0) {
      saveGuideProgress();
      const message = newlyDone.length === 1
        ? `Guide task complete: ${newlyDone[0]}.`
        : `Guide tasks complete: ${newlyDone.join(', ')}.`;
      showToast(message, 2800);
    }

    refreshTaskHighlight();
    if (isBuildGuideOpen()) renderBuildGuide();
  }

  function renderBuildGuide() {
    if (!isBuildGuideOpen()) return;
    const total = BUILD_GOALS.length;
    const doneCount = BUILD_GOALS.filter((goal) => guideDoneState[goal.id]).length;
    els.guideProgressText.textContent = `${doneCount} of ${total} done`;
    els.guideProgressBar.style.width = `${(doneCount / total) * 100}%`;

    const scrollTop = els.buildGuideBody.scrollTop;
    const openSpoilers = new Set(
      Array.from(els.buildGuideBody.querySelectorAll('.bg-spoiler[open]')).map((el) => el.dataset.spoilerFor)
    );
    const allDoneBanner = doneCount === total
      ? `<div class="bg-all-done">${GOAL_CHECK_ICON}<span>All tasks done. Your progress is saved.</span></div>`
      : '';

    const tasks = BUILD_GOALS.map((goal) => {
      const done = Boolean(guideDoneState[goal.id]);
      const expanded = guideExpandedId === goal.id;
      const tracked = guideSelectedId === goal.id;
      const spoilerOpen = openSpoilers.has(goal.id);
      const trackRow = tracked
        ? `<div class="bg-track-row">
            <span class="bg-track-label"><i aria-hidden="true"></i>${done ? 'Task complete' : 'Tracking this task'}</span>
            <button class="bg-track-stop" type="button" data-guide-untrack>Stop tracking</button>
          </div>
          <p class="bg-track-note">${done ? 'Everything green is correct. Nice work!' : 'Green parts and wires are correct. You do not need to change them.'}</p>`
        : `<button class="bg-track-btn" type="button" data-guide-track="${goal.id}"><i aria-hidden="true"></i>Track this task</button>`;
      return `
        <article class="bg-task${done ? ' is-done' : ''}${expanded ? ' is-open' : ''}${tracked ? ' is-tracked' : ''}" data-tag="${goal.tag}" data-task="${goal.id}">
          <button class="bg-task-head" type="button" data-guide-task="${goal.id}" aria-expanded="${expanded}" aria-controls="bg-body-${goal.id}">
            <span class="bg-check" aria-hidden="true">${GOAL_CHECK_ICON}</span>
            <span class="bg-task-text">
              <span class="bg-task-title">${goal.title}</span>
              <span class="bg-task-brief">${goal.brief}</span>
            </span>
            <span class="bg-task-tag">${goal.tag}</span>
            <span class="bg-chevron" aria-hidden="true">${GOAL_CHEVRON_ICON}</span>
          </button>
          <div class="bg-task-body" id="bg-body-${goal.id}"${expanded ? '' : ' hidden'}>
            ${trackRow}
            <div class="bg-hint"><span>Hint</span><p>${goal.hint}</p></div>
            <details class="bg-spoiler" data-spoiler-for="${goal.id}"${spoilerOpen ? ' open' : ''}>
              <summary><span class="spoiler-show">Show exact hint</span><span class="spoiler-hide">Hide exact hint</span></summary>
              <p>${goal.spoiler}</p>
            </details>
          </div>
        </article>`;
    }).join('');

    els.buildGuideBody.innerHTML = allDoneBanner + tasks;
    els.buildGuideBody.scrollTop = scrollTop;
  }

  function openBuildGuide() {
    if (quizState.active) closeQuiz();
    if (state.tutorial.active) closeTutorial();
    refreshGuideState();
    const nextGoal = BUILD_GOALS.find((goal) => !guideDoneState[goal.id]);
    guideExpandedId = guideSelectedId || (nextGoal ? nextGoal.id : null);
    els.buildGuidePanel.hidden = false;
    els.buildGuidePanel.classList.add('is-open');
    els.buildGuideBtn.classList.add('is-open');
    els.buildGuideBtn.setAttribute('aria-expanded', 'true');
    renderBuildGuide();
    const trackedEl = guideSelectedId
      ? els.buildGuideBody.querySelector(`.bg-task[data-task="${guideSelectedId}"]`)
      : null;
    if (trackedEl) trackedEl.scrollIntoView({ block: 'nearest' });
    else els.buildGuideBody.scrollTop = 0;
  }

  function closeBuildGuide() {
    if (!els.buildGuidePanel || els.buildGuidePanel.hidden) return;
    els.buildGuidePanel.hidden = true;
    els.buildGuidePanel.classList.remove('is-open');
    els.buildGuideBtn.classList.remove('is-open');
    els.buildGuideBtn.setAttribute('aria-expanded', 'false');
  }

  function toggleBuildGuide() {
    if (isBuildGuideOpen()) closeBuildGuide();
    else openBuildGuide();
  }

  function onBuildGuideBodyClick(event) {
    const trackBtn = event.target.closest('[data-guide-track]');
    if (trackBtn) {
      const id = trackBtn.dataset.guideTrack;
      if (BUILD_GOALS.some((goal) => goal.id === id)) {
        guideSelectedId = id;
        guideExpandedId = id;
        refreshTaskHighlight();
        renderBuildGuide();
      }
      return;
    }

    const stopBtn = event.target.closest('[data-guide-untrack]');
    if (stopBtn) {
      guideSelectedId = null;
      refreshTaskHighlight();
      renderBuildGuide();
      return;
    }

    const head = event.target.closest('[data-guide-task]');
    if (!head) return;
    const id = head.dataset.guideTask;
    if (guideSelectedId !== id) {
      guideSelectedId = id;
      guideExpandedId = id;
    } else {
      guideExpandedId = guideExpandedId === id ? null : id;
    }
    refreshTaskHighlight();
    renderBuildGuide();
  }

  /* ---------- Quiz ---------- */

  const QUIZ_QUESTIONS = [
    {
      type: 'choice',
      title: 'Why is it called an AND gate?',
      prompt: 'Pick the best explanation.',
      options: [
        'It lights the lamp only when both switches are OFF.',
        'Switch A AND Switch B must be ON to light the lamp.',
        'Switch A OR Switch B can light the lamp.',
        'It flips the switch signal: ON becomes OFF.'
      ],
      answer: 1,
      explain: 'AND needs both switches ON. One OFF switch is enough to keep the lamp dark.'
    },
    {
      type: 'choice',
      title: 'Which gate lets either switch light the lamp?',
      prompt: 'Switch A OR Switch B should be enough.',
      options: ['AND', 'NOT', 'OR', 'XNOR'],
      answer: 2,
      explain: 'OR lights the lamp when Switch A, Switch B, or both are ON.'
    },
    {
      type: 'choice',
      title: 'What does a NOT gate do?',
      prompt: 'Choose the best description.',
      options: [
        'Lights the lamp only when both switches are ON.',
        'Lights the lamp only when the switches are different.',
        'Blocks the signal from reaching the lamp.',
        'Flips the signal: ON becomes OFF, and OFF becomes ON.'
      ],
      answer: 3,
      explain: 'NOT is also called an inverter. It flips 1 to 0 and 0 to 1.'
    },
    {
      type: 'switch',
      gate: 'and',
      title: 'Make the AND gate light the lamp.',
      prompt: 'Flip Switch A and Switch B, then check the lamp.',
      explain: 'An AND gate needs Switch A AND Switch B ON to light the lamp.'
    },
    {
      type: 'switch',
      gate: 'xor',
      title: 'Make the XOR gate light the lamp.',
      prompt: 'Flip Switch A and Switch B so the lamp turns ON.',
      explain: 'XOR is ON when the switches are different: one ON and one OFF.'
    }
  ];

  const quizState = {
    active: false,
    index: 0,
    answers: [],
    answered: false,
    selected: null,
    switches: [0, 0]
  };

  function resetQuizRun() {
    quizState.index = 0;
    quizState.answers = [];
    quizState.answered = false;
    quizState.selected = null;
    quizState.switches = [0, 0];
  }

  function openQuiz() {
    if (state.tutorial.active) closeTutorial();
    closeBuildGuide();
    if (isCompact()) closeInspector();
    resetQuizRun();
    quizState.active = true;
    els.quiz.hidden = false;
    renderQuiz();
    focusQuizStart();
  }

  function closeQuiz() {
    if (!els.quiz || els.quiz.hidden) {
      quizState.active = false;
      return;
    }
    els.quiz.hidden = true;
    quizState.active = false;
    if (els.quizBtn) els.quizBtn.focus();
  }

  function retryQuiz() {
    resetQuizRun();
    renderQuiz();
    focusQuizStart();
  }

  function focusQuizStart() {
    const target = els.quizBody.querySelector('[data-quiz-option], [data-quiz-switch]')
      || (els.quizRetry.hidden ? null : els.quizRetry);
    if (target) target.focus();
  }

  function quizDotsHTML() {
    const total = QUIZ_QUESTIONS.length;
    const finished = quizState.index >= total;
    return QUIZ_QUESTIONS.map((_, index) => {
      const answer = quizState.answers[index];
      let cls = '';
      if (answer) cls = answer.correct ? 'is-correct' : 'is-wrong';
      else if (!finished && index === quizState.index) cls = 'is-current';
      return `<i class="${cls}"></i>`;
    }).join('');
  }

  function quizChoiceHTML(question) {
    const letters = ['A', 'B', 'C', 'D'];
    const answered = quizState.answered;
    const selected = quizState.selected;
    const options = question.options.map((text, index) => {
      let cls = 'quiz-option';
      let mark = '';
      if (answered) {
        if (index === question.answer) {
          cls += ' is-correct';
          mark = '✓';
        } else if (index === selected) {
          cls += ' is-wrong';
          mark = '✕';
        }
      }
      return `<button class="${cls}" type="button" data-quiz-option="${index}"${answered ? ' disabled' : ''}>
        <span class="quiz-option-letter">${letters[index]}</span>
        <span class="quiz-option-text">${escapeAttr(text)}</span>
        <span class="quiz-option-mark" aria-hidden="true">${mark}</span>
      </button>`;
    }).join('');
    return `<div class="quiz-options">${options}</div>`;
  }

  function quizSwitchHTML(question) {
    const def = PARTS[question.gate];
    const [a, b] = quizState.switches;
    const out = def.eval(a, b) ? 1 : 0;
    const locked = quizState.answered;
    const switchButton = (index, name, value) => `
      <button class="quiz-switch${value ? ' is-on' : ''}" type="button" data-quiz-switch="${index}" aria-pressed="${value ? 'true' : 'false'}"${locked ? ' disabled' : ''}>
        <span class="quiz-switch-name">${name}</span>
        <span class="quiz-switch-control">
          <span class="quiz-switch-state">${value ? 'ON' : 'OFF'}</span>
          <span class="toggle-track" aria-hidden="true"><span class="toggle-knob"></span></span>
        </span>
      </button>`;
    return `
      <div class="quiz-circuit" role="group" aria-label="${def.name} gate with Switch A, Switch B, and a lamp">
        <div class="quiz-switches">
          ${switchButton(0, 'Switch A', a)}
          ${switchButton(1, 'Switch B', b)}
        </div>
        <div class="quiz-stage">
          <div class="quiz-gate${out ? ' is-high' : ''}">
            <span class="quiz-gate-icon" aria-hidden="true">${gateIcon(question.gate)}</span>
            <span class="quiz-gate-name">${def.name}</span>
          </div>
          <span class="quiz-arrow${out ? ' is-high' : ''}" aria-hidden="true">→</span>
          <div class="quiz-lamp${out ? ' is-lit' : ''}" role="img" aria-label="Lamp is ${out ? 'lit' : 'dark'}">
            <span class="quiz-lamp-icon" aria-hidden="true">${lampIcon()}</span>
            <span class="quiz-lamp-name">Lamp</span>
            <span class="quiz-lamp-state">${out ? 'ON' : 'OFF'}</span>
          </div>
        </div>
      </div>`;
  }

  function renderQuizFeedback(question) {
    if (!quizState.answered) {
      els.quizFeedback.hidden = true;
      els.quizFeedback.innerHTML = '';
      els.quizFeedback.className = 'quiz-feedback';
      return;
    }
    const answer = quizState.answers[quizState.index];
    const correct = Boolean(answer && answer.correct);
    let text = question.explain;
    if (question.type === 'choice' && !correct) {
      text = `The correct answer is “${question.options[question.answer]}”. ${question.explain}`;
    }
    els.quizFeedback.hidden = false;
    els.quizFeedback.className = `quiz-feedback ${correct ? 'is-correct' : 'is-wrong'}`;
    els.quizFeedback.innerHTML = `<strong>${correct ? 'Correct!' : 'Not quite.'}</strong> ${escapeAttr(text)}`;
  }

  function renderQuiz() {
    if (!quizState.active) return;
    const total = QUIZ_QUESTIONS.length;
    const finished = quizState.index >= total;
    els.quizDots.innerHTML = quizDotsHTML();
    els.quizCard.scrollTop = 0;

    if (finished) {
      const score = quizState.answers.filter((answer) => answer && answer.correct).length;
      const message = score === total
        ? 'You know your gates. Try building them on the board.'
        : (score >= total - 2
          ? 'Good work. Open the Guide to review the gates you missed.'
          : 'Keep practicing. Open the Guide, then try the quiz again.');
      els.quizKicker.textContent = 'Quiz complete';
      els.quizProgress.textContent = `${score} / ${total}`;
      els.quizTitle.textContent = score === total ? 'Perfect score!' : (score >= total - 2 ? 'Nice work!' : 'Good start!');
      els.quizPrompt.textContent = `You got ${score} of ${total} correct.`;
      els.quizBody.innerHTML = `
        <div class="quiz-result">
          <div class="quiz-score-ring"><strong>${score}</strong><span>of ${total}</span></div>
          <p>${message}</p>
        </div>`;
      els.quizFeedback.hidden = true;
      els.quizFeedback.innerHTML = '';
      els.quizFeedback.className = 'quiz-feedback';
      els.quizCheck.hidden = true;
      els.quizNext.hidden = true;
      els.quizRetry.hidden = false;
      els.quizCloseBottom.textContent = 'Back to board';
      return;
    }

    const question = QUIZ_QUESTIONS[quizState.index];
    els.quizKicker.textContent = 'Quiz me';
    els.quizProgress.textContent = `${quizState.index + 1} of ${total}`;
    els.quizTitle.textContent = question.title;
    els.quizPrompt.textContent = question.prompt;
    els.quizBody.innerHTML = question.type === 'choice' ? quizChoiceHTML(question) : quizSwitchHTML(question);
    renderQuizFeedback(question);

    els.quizCheck.hidden = !(question.type === 'switch' && !quizState.answered);
    els.quizNext.hidden = !quizState.answered;
    els.quizNext.textContent = quizState.index === total - 1 ? 'See my score' : 'Next question';
    els.quizRetry.hidden = true;
    els.quizCloseBottom.textContent = 'Close';
  }

  function answerQuizChoice(index) {
    const question = QUIZ_QUESTIONS[quizState.index];
    if (!question || question.type !== 'choice' || quizState.answered) return;
    if (index < 0 || index >= question.options.length) return;
    quizState.selected = index;
    quizState.answered = true;
    quizState.answers[quizState.index] = { correct: index === question.answer, selected: index };
    renderQuiz();
    els.quizNext.focus();
  }

  function toggleQuizSwitch(index) {
    const question = QUIZ_QUESTIONS[quizState.index];
    if (!question || question.type !== 'switch' || quizState.answered) return;
    if (index !== 0 && index !== 1) return;
    quizState.switches[index] = quizState.switches[index] ? 0 : 1;
    renderQuiz();
    const button = els.quizBody.querySelector(`[data-quiz-switch="${index}"]`);
    if (button) button.focus();
  }

  function checkQuizSwitch() {
    const question = QUIZ_QUESTIONS[quizState.index];
    if (!question || question.type !== 'switch' || quizState.answered) return;
    const def = PARTS[question.gate];
    const out = def.eval(quizState.switches[0], quizState.switches[1]) ? 1 : 0;
    const correct = out === 1;
    quizState.answered = true;
    quizState.answers[quizState.index] = { correct, selected: quizState.switches.slice() };
    renderQuiz();
    els.quizNext.focus();
  }

  function nextQuizQuestion() {
    if (!quizState.answered) return;
    quizState.index += 1;
    quizState.answered = false;
    quizState.selected = null;
    quizState.switches = [0, 0];
    renderQuiz();
    focusQuizStart();
  }

  function onQuizBodyClick(event) {
    const option = event.target.closest('[data-quiz-option]');
    if (option) {
      answerQuizChoice(Number(option.dataset.quizOption));
      return;
    }
    const switchBtn = event.target.closest('[data-quiz-switch]');
    if (switchBtn) toggleQuizSwitch(Number(switchBtn.dataset.quizSwitch));
  }

  /* ---------- Bind events ---------- */

  function bindEvents() {
    els.paletteScroll.addEventListener('click', onPaletteClick);
    els.paletteScroll.addEventListener('pointerover', onPaletteOver);
    els.paletteScroll.addEventListener('focusin', onPaletteFocus);
    els.paletteScroll.addEventListener('dragstart', onPaletteDragStart);
    els.paletteScroll.addEventListener('dragend', onPaletteDragEnd);

    els.board.addEventListener('dragover', onBoardDragOver);
    els.board.addEventListener('drop', onBoardDrop);
    els.board.addEventListener('pointerdown', onBoardPointerDown);
    els.board.addEventListener('wheel', onBoardWheel, { passive: false });
    els.board.addEventListener('contextmenu', onBoardContextMenu);

    els.nodes.addEventListener('pointerdown', onNodesPointerDown);
    els.nodes.addEventListener('keydown', onNodesKeyDown);

    window.addEventListener('pointermove', onWindowPointerMove);
    window.addEventListener('pointerup', onWindowPointerUp);
    window.addEventListener('pointercancel', onWindowPointerUp);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    els.wheelCleanup = null;

    els.inspectorBody.addEventListener('click', onInspectorClick);
    els.inspectorBody.addEventListener('keydown', onInspectorKeyDown);
    els.closeGuide.addEventListener('click', closeInspector);
    els.guideToggle.addEventListener('click', () => {
      if (els.inspector.classList.contains('is-open')) closeInspector();
      else openInspector();
    });

    els.zoomIn.addEventListener('click', () => zoomByButton(1.18));
    els.zoomOut.addEventListener('click', () => zoomByButton(1 / 1.18));
    els.fitBtn.addEventListener('click', fitView);
    els.undoBtn.addEventListener('click', undo);
    els.redoBtn.addEventListener('click', redo);
    els.tidyBtn.addEventListener('click', tidyLayout);

    els.clearBtn.addEventListener('click', () => {
      if (els.clearBtn.disabled) return;
      if (!clearArmed) {
        clearArmed = true;
        els.clearBtn.textContent = 'Click again to clear';
        els.clearBtn.classList.add('is-armed');
        clearTimer = setTimeout(() => {
          resetClearButton();
          updateToolbar();
        }, 3000);
        return;
      }
      clearBoard();
      updateToolbar();
    });

    els.emptyStart.addEventListener('click', () => addPartAtCenter('toggle'));
    els.starterBtn.addEventListener('click', loadStarter);
    els.loadBtn.addEventListener('click', loadCircuitFromFile);
    els.saveBtn.addEventListener('click', saveCircuitToFile);
    els.loadFileInput.addEventListener('change', onLoadInputChange);
    els.buildGuideBtn.addEventListener('click', toggleBuildGuide);
    els.closeBuildGuide.addEventListener('click', closeBuildGuide);
    els.buildGuideBody.addEventListener('click', onBuildGuideBodyClick);
    els.quizBtn.addEventListener('click', openQuiz);
    els.quizClose.addEventListener('click', closeQuiz);
    els.quizCloseBottom.addEventListener('click', closeQuiz);
    els.quizShade.addEventListener('click', closeQuiz);
    els.quizBody.addEventListener('click', onQuizBodyClick);
    els.quizCheck.addEventListener('click', checkQuizSwitch);
    els.quizNext.addEventListener('click', nextQuizQuestion);
    els.quizRetry.addEventListener('click', retryQuiz);
    els.tutorialBtn.addEventListener('click', () => {
      if (state.tutorial.active) return;
      startTutorial();
    });

    els.tutNext.addEventListener('click', tutorialNext);
    els.tutAuto.addEventListener('click', tutorialAuto);
    els.tutSkip.addEventListener('click', closeTutorial);
  }

  /* ---------- Init ---------- */

  function init() {
    state.compact = isCompact();
    loadSavedLibrary();
    loadGuideProgress();
    buildPalette();
    bindEvents();
    applyView();
    renderBoardNodes();
    renderInspector();
    updateUndoButtons();

    // Let the board paint first, then open the tutorial once.
    setTimeout(() => {
      if (state.tutorial.active || quizState.active || hasSeenTutorial()) return;
      markTutorialSeen();
      startTutorial();
    }, 320);
  }

  init();
})();
