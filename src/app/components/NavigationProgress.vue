<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'

/**
 * Slim top progress bar during route navigation (lazy chunk download + guards).
 * Only appears if navigation takes longer than 150ms, so fast navigations don't flicker.
 */
const router = useRouter()
const visible = ref(false)
const progress = ref(0)
let delayTimer: ReturnType<typeof setTimeout> | undefined
let tickTimer: ReturnType<typeof setInterval> | undefined

function start() {
  clearTimeout(delayTimer)
  delayTimer = setTimeout(() => {
    visible.value = true
    progress.value = 10
    tickTimer = setInterval(() => {
      progress.value = Math.min(progress.value + (90 - progress.value) * 0.1, 90)
    }, 200)
  }, 150)
}

function done() {
  clearTimeout(delayTimer)
  clearInterval(tickTimer)
  if (!visible.value)
    return
  progress.value = 100
  setTimeout(() => {
    visible.value = false
    progress.value = 0
  }, 200)
}

const removeBefore = router.beforeEach(() => start())
const removeAfter = router.afterEach(() => done())
const removeError = router.onError(() => done())

onBeforeUnmount(() => {
  removeBefore()
  removeAfter()
  removeError()
  done()
})
</script>

<template>
  <div
    v-show="visible"
    class="fixed inset-x-0 top-0 z-[100] h-0.5 origin-left bg-primary transition-transform duration-200 rtl:origin-right"
    :style="{ transform: `scaleX(${progress / 100})` }"
    role="progressbar"
    aria-label="Page loading"
    :aria-valuenow="Math.round(progress)"
  />
</template>
