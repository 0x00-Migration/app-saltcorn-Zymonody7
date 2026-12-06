/**
 * @category server
 * @module markup/blockly
 * @subcategory markup
 */
/**
 * @param {object} opts
 * @param {string} opts.locale
 * @returns {string}
 */
declare const blocklyImportScripts: ({ locale }: {
    locale: string;
}) => string;
/**
 * @param {boolean} hasActions
 * @returns {string}
 */
declare const blocklyToolbox: (hasActions: boolean) => string;
export { blocklyImportScripts, blocklyToolbox };
//# sourceMappingURL=blockly.d.ts.map