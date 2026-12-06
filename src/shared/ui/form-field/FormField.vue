<script setup lang="ts">
import { computed, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import Label from '../label/Label.vue'

/**
 * Accessible label + control + error/hint wiring.
 * The default slot receives `{ id, describedBy, invalid }` to bind onto the control.
 *
 * `error` may be an i18n key (zod schemas use keys as messages, e.g. 'auth.validation.email')
 * or a plain string (e.g. from the server). Keys are translated automatically.
 */
const props = defineProps<{ label: string, error?: string, hint?: string }>()
const id = useId()
const messageId = `${id}-message`

const { t, te } = useI18n()
const errorText = computed(() => props.error && te(props.error)
  ? t(props.error)
  : props.error)
</script>

<template>
  <div class="grid gap-2">
    <Label :for="id">
      {{ props.label }}
    </Label>
    <slot :id="id" :described-by="error || hint ? messageId : undefined" :invalid="!!error" />
    <p v-if="errorText" :id="messageId" class="text-sm text-destructive" role="alert">
      {{ errorText }}
    </p>
    <p v-else-if="hint" :id="messageId" class="text-sm text-muted-foreground">
      {{ hint }}
    </p>
  </div>
</template>
