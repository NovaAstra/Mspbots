<script setup lang="ts">
const isDesktop = useMediaQuery('(min-width: 768px)')

const isOpen = ref(false)

const { sidebar } = useAppSettings()

const direction = useTextDirection()

function handleChangeDirection(dir: 'ltr' | 'rtl') {
  direction.value = dir
  sidebar.value.side = dir === 'rtl' ? 'right' : 'left'
}
</script>

<template>1</template>