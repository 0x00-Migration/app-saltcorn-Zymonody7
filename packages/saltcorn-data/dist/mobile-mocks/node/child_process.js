"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execSync = void 0;
const execSync = (command, options) => {
    throw new Error("exec sync may not be called in a mobile enviroment");
};
exports.execSync = execSync;
exports.default = exports.execSync;
//# sourceMappingURL=child_process.js.map