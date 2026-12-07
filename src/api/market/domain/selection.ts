import { z } from "zod";

const INDENT = "  ";

function unwrap(schema: z.core.$ZodType): z.core.$ZodType {
  if (schema instanceof z.ZodOptional || schema instanceof z.ZodNullable) {
    return unwrap(schema.unwrap());
  }
  if (schema instanceof z.ZodArray) {
    return unwrap(schema.element);
  }
  return schema;
}

function fieldsOf(
  schema: z.ZodObject,
  args: ReadonlyMap<string, string>,
  depth: number,
): string {
  const padding = INDENT.repeat(depth);

  return Object.entries(schema.shape)
    .map(([name, field]) => {
      const target = unwrap(field);
      const call = `${name}${args.get(name) ?? ""}`;

      return target instanceof z.ZodObject
        ? `${padding}${call} {\n${fieldsOf(target, args, depth + 1)}\n${padding}}`
        : `${padding}${call}`;
    })
    .join("\n");
}

export function selectionOf(
  schema: z.ZodObject,
  args: ReadonlyMap<string, string> = new Map(),
  depth = 1,
): string {
  return `{\n${fieldsOf(schema, args, depth)}\n${INDENT.repeat(depth - 1)}}`;
}
