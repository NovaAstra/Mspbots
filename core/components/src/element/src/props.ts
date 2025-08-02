import type { PropType, Component, NativeElements, ExtractPropTypes } from "vue"

export type NativeTag = keyof NativeElements;

export const ElementProps = {
  asChild: {
    type: Boolean,
    default: false,
  },
  as: {
    type: [String, Object] as PropType<NativeTag | Component>,
    default: 'div',
  },
}

export type ElementPropsType = {
  asChild?: boolean;
  as?: NativeTag | Component;
}
