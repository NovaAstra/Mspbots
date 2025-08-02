import { pascalCase, classes } from './lodash'

export function createNamespace(namespace: string) {
  return (name: string) => {
    const scope = `${namespace}-${name}`

    function m(suffix: string) {
      if (!suffix) return scope
      if (suffix.startsWith('$')) return suffix.replace('$', scope)
      if (suffix.startsWith('--')) return `${scope}${suffix}`
      return `${scope}__${suffix}`
    }

    return {
      name: pascalCase(scope),
      m,
      classes,
    }
  }
}

export const namespace = createNamespace('m')