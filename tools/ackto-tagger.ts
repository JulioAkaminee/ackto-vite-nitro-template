import { parse } from "@babel/parser";
import MagicString from "magic-string";
import path from "node:path";
import { walk } from "estree-walker";
import type { Plugin } from "vite";

/**
 * Stamps every JSX element with `data-ackto-id` and `data-ackto-name`.
 *
 * Ackto's preview injects a client script that resolves a clicked DOM node back
 * to its source location through those attributes. Without them the "select
 * component" and visual-edit affordances find nothing and quietly do nothing —
 * the script waits a minute for a tagged element and then only writes a console
 * warning, so a mismatch here is invisible until someone tries the feature.
 *
 * It lives in the app rather than coming from npm on purpose: it runs on every
 * build of this project, with full filesystem access, and a package under
 * someone else's scope would be an open door into that build.
 *
 * `apply: "serve"` keeps it out of production bundles — the attributes exist
 * only while Ackto is previewing the app.
 */

const VALID_EXTENSIONS = new Set([".jsx", ".tsx"]);

export default function acktoTagger(): Plugin {
  return {
    name: "vite-plugin-ackto-tagger",
    apply: "serve",
    enforce: "pre",

    async transform(code: string, id: string) {
      try {
        if (
          !VALID_EXTENSIONS.has(path.extname(id)) ||
          id.includes("node_modules")
        ) {
          return null;
        }

        const ast = parse(code, {
          sourceType: "module",
          plugins: ["jsx", "typescript"],
        });

        const ms = new MagicString(code);
        const fileRelative = path.relative(process.cwd(), id);

        walk(ast as any, {
          enter(node: any) {
            try {
              if (node.type !== "JSXOpeningElement") return;

              if (node.name?.type !== "JSXIdentifier") return;
              const tagName = node.name.name as string;
              if (!tagName) return;

              const alreadyTagged = node.attributes?.some(
                (attr: any) =>
                  attr.type === "JSXAttribute" &&
                  attr.name?.name === "data-ackto-id",
              );
              if (alreadyTagged) return;

              const loc = node.loc?.start;
              if (!loc) return;

              if (node.name.end != null) {
                ms.appendLeft(
                  node.name.end,
                  ` data-ackto-id="${fileRelative}:${loc.line}:${loc.column}" data-ackto-name="${tagName}"`,
                );
              }
            } catch (error) {
              console.warn(
                `[ackto-tagger] Warning: Failed to process JSX node in ${id}:`,
                error,
              );
            }
          },
        });

        if (ms.toString() === code) return null;

        return {
          code: ms.toString(),
          // `source` is not optional in practice: without it the map carries a
          // null source, and a bundler that resolves that path lands on the
          // containing directory instead of the file.
          map: ms.generateMap({ source: id, includeContent: true, hires: true }),
        };
      } catch (error) {
        // A tagging failure must never break the user's build: the component
        // selector degrades, the app still compiles.
        console.warn(
          `[ackto-tagger] Warning: Failed to transform ${id}:`,
          error,
        );
        return null;
      }
    },
  };
}
