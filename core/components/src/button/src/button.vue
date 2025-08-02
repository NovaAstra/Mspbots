<script lang="ts">
import type { ElementPropsType } from "../../element";

export interface ButtonIcon {
  prefix?: string;
  suffix?: string;
  loading?: string;
}

export interface ButtonProps extends ElementPropsType {
  round?: boolean;
  circle?: boolean;
  color?: string;
  link?: boolean;
  text?: boolean;
  block?: boolean;
  plain?: boolean;
  dashed?: boolean;
  ghost?: boolean;
  strong?: boolean;
  autofocus?: boolean;
  disabled?: boolean;
  loading?: boolean;
  icon?: string | ButtonIcon;
}
</script>

<script setup lang="ts">
import { Element } from "../../element";

defineOptions({
  inheritAttrs: false,
});

withDefaults(defineProps<ButtonProps>(), {
  as: "button",
});

defineSlots<{
  default?: () => any;
}>();
</script>

<template>
  <Element :as-child="asChild" :as="as" v-bind="$attrs">
    <slot />
  </Element>
</template>
