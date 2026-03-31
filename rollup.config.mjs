import commonjs from "@rollup/plugin-commonjs";
import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import { builtinModules } from "node:module";

export default {
	input: "src/plugin.ts",
	output: {
		file: ".sdPlugin/bin/plugin.js",
		format: "es",
		sourcemap: true,
	},
	external: [
		...builtinModules,
		...builtinModules.map((m) => `node:${m}`),
	],
	plugins: [
		resolve({ preferBuiltins: true }),
		commonjs(),
		typescript(),
	],
};
