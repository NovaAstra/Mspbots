import { compact, flatten, isArray } from "lodash-es"

export type ClassValue =
  | string
  | null
  | undefined
  | false
  | [condition: boolean, truthy: ClassValue, falsy?: ClassValue];

export function camelize(s: string): string {
  if (!s) return s;
  const result = s.replace(/[-_](\w)/g, (_, p: string) => p.toUpperCase());
  return result.charAt(0).toLowerCase() + result.slice(1);
}

export function pascalCase(s: string): string {
  const camel = camelize(s);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}

export function classes(...args: ClassValue[]): string[] {
  return compact(
    flatten(
      args.map((item) => {
        if (isArray(item)) {
          const [condition, truthy, falsy = null] = item;
          return condition ? truthy : falsy;
        }
        return item;
      })
    )
  ) as string[]
}