// Auto-generated — do not edit
import {GameObject} from "@engine";
import {ScriptRegistry} from "@engine/runtime";

declare const require: {
    context(path: string, deep?: boolean, filter?: RegExp): {
        keys(): string[];
        (key: string): Record<string, unknown>;
    };
};

const context = require.context("../../assets", true, /^(?!.*\.(worker|test|spec)\.(ts|js)$)(?!.*\.d\.ts$).*\.(ts|js)$/);

for(const key of context.keys())
{
    const mod = context(key);
    for(const exportName in mod)
    {
        const exported = mod[exportName];
        if(typeof exported === "function" && exported.prototype instanceof GameObject)
        {
            ScriptRegistry.register(exportName, exported as new (...args: any[]) => GameObject);
        }
    }
}
