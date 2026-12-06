<script setup lang="ts">
import { onErrorCaptured, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import IconTriangleAlert from '~icons/lucide/triangle-alert'
import { logger } from '@/shared/lib'
import { Button } from '@/shared/ui'

/**
 * Catches render/lifecycle errors from its subtree so one broken page doesn't blank the app.
 * Changing `resetKey` (e.g. the route path) clears the error automatically.
 */
const props = defineProps<{ resetKey?: unknown }>()

const { t } = useI18n()
const error = ref<unknown>(null)
const attempt = ref(0)

onErrorCaptured((err, _instance, info) => {
  logger.error(`Error boundary caught (${info})`, err)
  error.value = err
  return false // stop propagation – handled here
})

watch(() => props.resetKey, () => (error.value = null))

function retry() {
  error.value = null
  attempt.value++ // remount the subtree
}
</script>

<template>
  <div v-if="error" role="alert" class="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
    <IconTriangleAlert class="size-10 text-destructive" aria-hidden="true" />
    <h2 class="text-xl font-semibold">
      {{ t('errorBoundary.title') }}
    </h2>
    <p class="text-muted-foreground">
      {{ t('errorBoundary.body') }}
    </p>
    <Button @click="retry">
      {{ t('common.retry') }}
    </Button>
  </div>
  <div v-else :key="attempt" class="contents">
    <slot />
  </div>
</template>
