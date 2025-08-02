import { defineComponent } from "vue"
import { namespace } from "../../shared"

const { name } = namespace("slot");

export const Slot = defineComponent({
  name: name,
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      if (!slots.default)
        return null
    }
  }
})