import { defineComponent, h } from "vue"
import { namespace } from "../../shared"
import { SELF_CLOSING_TAGS } from "./constants"
import { ElementProps } from "./props"
import { Slot } from "./slot"

const { name } = namespace("element");

export const Element = defineComponent({
  name: name,
  inheritAttrs: false,
  props: ElementProps,
  setup(props, { attrs, slots }) {
    const asTag = props.asChild ? 'template' : props.as

    if (typeof asTag === 'string' && SELF_CLOSING_TAGS.includes(asTag))
      return () => h(asTag, attrs)

    if (asTag !== 'template')
      return () => h(props.as, attrs, { default: slots.default })

    return () => h(Slot, attrs, { default: slots.default })
  },
})