import { type VNode, Fragment } from 'vue'

export function flattenVNodes(children?: VNode[]): VNode[] {
  if (!children) return [];

  return children.flatMap((child) => {
    if (child.type === Fragment)
      return flattenVNodes(child.children as VNode[])
    return [child]
  })
}
