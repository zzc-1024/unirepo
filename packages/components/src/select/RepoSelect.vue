<script setup lang="ts" generic="T extends string | number = string">
import {
  SelectContent,
  SelectGroup,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectPortal,
  SelectRoot,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from 'reka-ui';
import { computed, useAttrs, useId } from 'vue';

import type { RepoSelectOption } from './types';

defineOptions({ inheritAttrs: false });

type SelectValue = T | T[] | undefined;

const props = withDefaults(
  defineProps<{
    /** 选项列表。 */
    items: RepoSelectOption<T>[];
    /** 受控值。 */
    modelValue?: SelectValue;
    /** 非受控初始值。 */
    defaultValue?: SelectValue;
    /** 是否多选。 */
    multiple?: boolean;
    /** 可见标签。 */
    label?: string;
    /** 未选择时提示。 */
    placeholder?: string;
    /** 受控打开状态。 */
    open?: boolean;
    /** 非受控初始打开状态。 */
    defaultOpen?: boolean;
    /** 是否禁用。 */
    disabled?: boolean;
    /** 表单字段名。 */
    name?: string;
    /** 是否必填。 */
    required?: boolean;
    /** 内容定位模式。 */
    position?: 'item-aligned' | 'popper';
    /** 阅读方向。 */
    dir?: 'ltr' | 'rtl';
    /** 字段标识。 */
    id?: string;
    /** 无可见标签时的无障碍名称。 */
    ariaLabel?: string;
  }>(),
  {
    modelValue: undefined,
    defaultValue: undefined,
    multiple: false,
    label: '',
    placeholder: '请选择',
    open: undefined,
    defaultOpen: false,
    disabled: false,
    name: undefined,
    required: false,
    position: 'popper',
    dir: undefined,
    id: undefined,
    ariaLabel: '选择选项',
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: SelectValue];
  'update:open': [value: boolean];
}>();

const attrs = useAttrs();
const generatedId = useId();
const fieldId = computed(() => props.id ?? `repo-select-${generatedId}`);
const labelId = computed(() => `${fieldId.value}-label`);
const groupedItems = computed(() => {
  const groups = new Map<string | undefined, RepoSelectOption<T>[]>();
  for (const item of props.items) {
    const entries = groups.get(item.group) ?? [];
    entries.push(item);
    groups.set(item.group, entries);
  }
  return [...groups].map(([group, entries]) => ({ group, entries }));
});

function updateModelValue(value: unknown): void {
  if (
    value === undefined ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    (Array.isArray(value) &&
      value.every((item) => typeof item === 'string' || typeof item === 'number'))
  ) {
    emit('update:modelValue', value as SelectValue);
    return;
  }
  throw new TypeError('RepoSelect only supports string and number values.');
}
</script>

<template>
  <div v-bind="attrs" class="repo-select-field">
    <label v-if="props.label" :id="labelId" class="repo-select__label" :for="fieldId">
      {{ props.label }}
    </label>
    <SelectRoot
      :model-value="props.modelValue"
      :default-value="props.defaultValue"
      :multiple="props.multiple"
      :open="props.open"
      :default-open="props.defaultOpen"
      :disabled="props.disabled"
      :name="props.name"
      :required="props.required"
      :dir="props.dir"
      @update:model-value="updateModelValue"
      @update:open="emit('update:open', $event)"
    >
      <SelectTrigger
        :id="fieldId"
        class="repo-select__trigger"
        :aria-label="props.label ? undefined : props.ariaLabel"
        :aria-labelledby="props.label ? labelId : undefined"
      >
        <SelectValue class="repo-select__value" :placeholder="props.placeholder" />
        <SelectIcon class="repo-select__icon">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
        </SelectIcon>
      </SelectTrigger>

      <SelectPortal>
        <SelectContent
          class="repo-select__content"
          :position="props.position"
          :side-offset="6"
          :collision-padding="8"
        >
          <SelectScrollUpButton class="repo-select__scroll-button">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 10 4-4 4 4" /></svg>
          </SelectScrollUpButton>
          <SelectViewport class="repo-select__viewport">
            <template v-for="section in groupedItems" :key="section.group ?? '__plain__'">
              <SelectGroup v-if="section.group" class="repo-select__group">
                <SelectLabel class="repo-select__group-label">{{ section.group }}</SelectLabel>
                <SelectItem
                  v-for="item in section.entries"
                  :key="item.value"
                  class="repo-select__item"
                  :value="item.value"
                  :disabled="item.disabled"
                  :text-value="item.label"
                >
                  <SelectItemIndicator class="repo-select__indicator">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="m3.5 8 3 3 6-6" />
                    </svg>
                  </SelectItemIndicator>
                  <span class="repo-select__item-copy">
                    <SelectItemText>{{ item.label }}</SelectItemText>
                    <small v-if="item.description">{{ item.description }}</small>
                  </span>
                </SelectItem>
              </SelectGroup>
              <template v-else>
                <SelectItem
                  v-for="item in section.entries"
                  :key="item.value"
                  class="repo-select__item"
                  :value="item.value"
                  :disabled="item.disabled"
                  :text-value="item.label"
                >
                  <SelectItemIndicator class="repo-select__indicator">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="m3.5 8 3 3 6-6" />
                    </svg>
                  </SelectItemIndicator>
                  <span class="repo-select__item-copy">
                    <SelectItemText>{{ item.label }}</SelectItemText>
                    <small v-if="item.description">{{ item.description }}</small>
                  </span>
                </SelectItem>
              </template>
            </template>
          </SelectViewport>
          <SelectScrollDownButton class="repo-select__scroll-button">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>
          </SelectScrollDownButton>
        </SelectContent>
      </SelectPortal>
    </SelectRoot>
  </div>
</template>

<style>
.repo-select__label {
  display: block;
  margin-bottom: var(--space-2);
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

.repo-select__trigger {
  display: flex;
  width: 100%;
  min-height: 2.5rem;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text-primary);
  font-size: var(--font-size-sm);
  cursor: pointer;
}

.repo-select__trigger:hover:not([data-disabled]) {
  border-color: var(--color-primary);
}

.repo-select__trigger:focus-visible {
  outline: 0;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

.repo-select__trigger[data-placeholder] {
  color: var(--color-text-muted);
}

.repo-select__trigger[data-disabled] {
  background: var(--color-surface-muted);
  cursor: not-allowed;
  opacity: 0.6;
}

.repo-select__value {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.repo-select__icon svg,
.repo-select__scroll-button svg {
  width: 0.9375rem;
  height: 0.9375rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
}

.repo-select__content {
  z-index: 1100;
  width: var(--reka-select-trigger-width);
  min-width: 14rem;
  max-height: min(20rem, var(--reka-select-content-available-height));
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  outline: 0;
  background: var(--color-surface-raised);
  box-shadow: var(--shadow-popover);
  transform-origin: var(--reka-select-content-transform-origin);
}

.repo-select__viewport {
  padding: var(--space-1);
}

.repo-select__item {
  position: relative;
  display: flex;
  min-height: 2.5rem;
  align-items: center;
  gap: var(--space-2);
  padding: 0.5rem 0.625rem;
  border-radius: var(--radius-sm);
  outline: 0;
  color: var(--color-text-primary);
  cursor: default;
  user-select: none;
}

.repo-select__item[data-highlighted] {
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
}

.repo-select__item[data-disabled] {
  cursor: not-allowed;
  opacity: 0.45;
}

.repo-select__indicator {
  display: grid;
  width: 1rem;
  height: 1rem;
  place-items: center;
  flex: 0 0 auto;
  color: var(--color-primary);
}

.repo-select__indicator svg {
  width: 0.875rem;
  height: 0.875rem;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.8;
}

.repo-select__item-copy {
  min-width: 0;
}

.repo-select__item-copy small {
  display: block;
  margin-top: 0.125rem;
  color: var(--color-text-muted);
  font-size: 0.6875rem;
}

.repo-select__group-label {
  padding: 0.5rem 0.625rem 0.25rem;
  color: var(--color-text-muted);
  font-size: 0.6875rem;
  font-weight: var(--font-weight-semibold);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.repo-select__scroll-button {
  display: grid;
  height: 1.5rem;
  place-items: center;
  color: var(--color-text-muted);
}
</style>
