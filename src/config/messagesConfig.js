const messagesConfig = {
  placeholders: { nameInput: 'Enter your BGMI name' },
  buttons: { generate: 'Generate', copy: 'Copy' },
  toasts: {
    copied: (value) => `"${value}" copied to clipboard.`,
    emptyCopyError: 'Empty string cannot be copied.',
    emptyInputError: 'Please enter a name to generate styles.',
  },
  limits: { nameMaxLength: 40 },
};

export default messagesConfig;
