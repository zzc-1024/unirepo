<script setup lang="ts">
import { computed, useAttrs, useId, useSlots, useTemplateRef } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 受控输入值。 */
    modelValue?: string | number | null;
    /** 字段标签。 */
    label?: string;
    /** 字段说明。 */
    description?: string;
    /** 输入提示。 */
    placeholder?: string;
    /** 原生输入类型。 */
    type?: 'text' | 'search' | 'email' | 'password' | 'url' | 'tel' | 'number';
    /** 是否禁用。 */
    disabled?: boolean;
    /** 是否只读。 */
    readonly?: boolean;
    /** 是否必填。 */
    required?: boolean;
    /** 字段名称。 */
    name?: string;
    /** 字段标识。 */
    id?: string;
    /** 无可见标签时的无障碍名称。 */
    ariaLabel?: string;
    /** 紧凑展示。 */
    compact?: boolean;
  }>(),
  {
    modelValue: '',
    label: '',
    description: '',
    placeholder: '',
    type: 'text',
    disabled: false,
    readonly: false,
    required: false,
    name: undefined,
    id: undefined,
    ariaLabel: undefined,
    compact: false,
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const slots = useSlots();
const attrs = useAttrs();
const generatedId = useId();
const fieldId = computed(() => props.id ?? `repo-input-${generatedId}`);
const descriptionId = computed(() => `${fieldId.value}-description`);
const input = useTemplateRef<HTMLInputElement>('input');
const inputAttrs = computed(() => {
  const result = { ...attrs };
  delete result.class;
  delete result.style;
  return result;
});

defineExpose({
  focus: (options?: FocusOptions) => input.value?.focus(options),
});

function updateValue(event: Event): void {
  emit('update:modelValue', (event.target as HTMLInputElement).value);
}
</script>

<template>
  <div
    class="repo-input-field"
    :class="[{ 'repo-input-field--compact': props.compact }, attrs.class]"
    :style="attrs.style"
  >
    <label v-if="props.label" class="repo-input__label" :for="fieldId">{{ props.label }}</label>
    <div class="repo-input" :class="{ 'repo-input--disabled': props.disabled }">
      <span v-if="slots.leading" class="repo-input__leading"><slot name="leading" /></span>
      <input
        :id="fieldId"
        ref="input"
        v-bind="inputAttrs"
        class="repo-input__control"
        :value="props.modelValue ?? ''"
        :type="props.type"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        :readonly="props.readonly"
        :required="props.required"
        :name="props.name"
        :aria-label="props.label ? undefined : props.ariaLabel"
        :aria-describedby="props.description ? descriptionId : undefined"
        @input="updateValue"
      />
      <span v-if="slots.trailing" class="repo-input__trailing"><slot name="trailing" /></span>
    </div>
    <p v-if="props.description" :id="descriptionId" class="repo-input__description">
      {{ props.description }}
    </p>
  </div>
</template>

<style scoped>
.repo-input-field {
  display: grid;
  min-width: 0;
  gap: var(--space-2);
}

.repo-input__label {
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.repo-input {
  display: flex;
  min-width: 0;
  min-height: 2.5rem;
  align-items: center;
  gap: var(--space-2);
  padding: 0 0.625rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text-primary);
  transition:
    border-color var(--duration-fast) var(--ease-standard),
    box-shadow var(--duration-fast) var(--ease-standard);
}

.repo-input:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

.repo-input--disabled {
  background: var(--color-surface-muted);
  opacity: 0.6;
}

.repo-input__control {
  width: 100%;
  min-width: 0;
  padding: 0.5rem 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font-size: var(--font-size-md);
}

.repo-input__control::placeholder {
  color: var(--color-text-muted);
}

.repo-input__leading,
.repo-input__trailing {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  color: var(--color-text-muted);
}

.repo-input__leading :deep(svg) {
  width: 1rem;
  height: 1rem;
  fill: none;
  stroke: currentColor;
}

.repo-input__description {
  margin: 0;
  color: var(--color-text-muted);
  font-size: var(--font-size-xs);
  line-height: 1.5;
}

.repo-input-field--compact .repo-input {
  min-height: 2.125rem;
  padding-inline: 0.5625rem;
  border-radius: var(--radius-sm);
}

.repo-input-field--compact .repo-input__control {
  padding-block: 0.375rem;
  font-size: var(--font-size-xs);
}

@media (prefers-reduced-motion: reduce) {
  .repo-input {
    transition: none;
  }
}
</style>
