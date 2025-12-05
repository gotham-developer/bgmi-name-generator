const generatorConfig = {
  variants: [
    // Base
    { id: 'plain', label: 'Plain', transformId: 'identity' },

    // Map-based fonts
    { id: 'bold', label: 'Bold', fontMapId: 'bold' },
    { id: 'italic', label: 'Italic', fontMapId: 'italic' },
    { id: 'boldItalic', label: 'Bold Italic', fontMapId: 'boldItalic' },
    { id: 'script', label: 'Script', fontMapId: 'script' },
    { id: 'bubble', label: 'Bubble / Circled', fontMapId: 'bubble' },
    { id: 'fraktur', label: 'Fraktur / Gothic', fontMapId: 'fraktur' },
    { id: 'doubleStruck', label: 'Double Struck', fontMapId: 'doubleStruck' },
    { id: 'monospace', label: 'Monospace', fontMapId: 'monospace' },

    // Decorator styles
    { id: 'dotty', label: 'Dotty Joiner', transformId: 'dottyJoiner' },
    { id: 'wavy', label: 'Wavy Joiner', transformId: 'wavyJoiner' },
    { id: 'strike', label: 'Strike Through', transformId: 'strikeThrough' },
    {
      id: 'tildeStrike',
      label: 'Tilde Strike',
      transformId: 'tildeStrikeThrough',
    },
    { id: 'underline', label: 'Underline', transformId: 'underline' },
    {
      id: 'doubleUnderline',
      label: 'Double Underline',
      transformId: 'doubleUnderline',
    },
    { id: 'slash', label: 'Slash Through', transformId: 'slashThrough' },
    { id: 'stinky', label: 'Stinky', transformId: 'stinky' },
    { id: 'emojiRandom', label: 'Emoji Random Fire', transformId: 'emojiRandom' },

    // Extra fun
    { id: 'kirbyHug', label: 'Kirby Hug', transformId: 'kirbyHug' },
    { id: 'fireworks', label: 'Fireworks', transformId: 'fireworks' },
    { id: 'heartJoiner', label: 'Heart Joiner', transformId: 'heartJoiner' },
    { id: 'arrowJoiner', label: 'Arrow Joiner', transformId: 'arrowJoiner' },
    { id: 'bracketDecor', label: 'Bracket Decor', transformId: 'bracketDecor' },
    { id: 'diamondDecor', label: 'Diamond Decor', transformId: 'diamondDecor' },
    { id: 'starDecor', label: 'Star Decor', transformId: 'starDecor' },
    { id: 'waveDecor', label: 'Wave Decor', transformId: 'waveDecor' },
    { id: 'flickerDecor', label: 'Flicker Decor', transformId: 'flickerDecor' },
    { id: 'xJoiner', label: 'X Joiner', transformId: 'xJoiner' },
    { id: 'dottedCircle', label: 'Dotted Circle', transformId: 'dottedCircle' },
    { id: 'squareJoiner', label: 'Square Joiner', transformId: 'squareJoiner' },
    { id: 'circleJoiner', label: 'Circle Joiner', transformId: 'circleJoiner' },
    { id: 'emojiHearts', label: 'Emoji Hearts', transformId: 'emojiHearts' },

    // Super fancy
    { id: 'superFancy1', label: 'Super Fancy 1', transformId: 'superFancy1' },
    { id: 'superFancy2', label: 'Super Fancy 2', transformId: 'superFancy2' },
    { id: 'superFancy3', label: 'Super Fancy 3', transformId: 'superFancy3' },
    { id: 'superFancy4', label: 'Super Fancy 4', transformId: 'superFancy4' },
    { id: 'superFancy5', label: 'Super Fancy 5', transformId: 'superFancy5' },

    // Special char decorations
    { id: 'reverseText', label: 'Reverse Text', transformId: 'reverseText' },
    { id: 'smallify', label: 'Smallify', transformId: 'smallify' },
    { id: 'unicodeWave', label: 'Unicode Wave', transformId: 'unicodeWave' },
    { id: 'unicodeRock', label: 'Unicode Rock', transformId: 'unicodeRock' },
    { id: 'unicodeSlash', label: 'Unicode Slash', transformId: 'unicodeSlash' },
  ],
};

export default generatorConfig;
