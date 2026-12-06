<script setup lang="ts">
import { useSlots } from 'vue';

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** 视觉层级。 */
    variant?: 'solid' | 'outline' | 'soft' | 'ghost';
    /** 语义颜色。 */
    tone?: 'neutral' | 'primary' | 'danger';
    /** 控件尺寸。 */
    size?: 'sm' | 'md' | 'icon';
    /** 是否禁用。 */
    disabled?: boolean;
    /** 原生按钮类型。 */
    type?: 'button' | 'submit' | 'reset';
  }>(),
  {
    variant: 'outline',
    tone: 'neutral',
    size: 'md',
    disabled: false,
    type: 'button',
  },
);

const slots = useSlots();
</script>

<template>
  <button
    v-bind="$attrs"
    class="repo-button"
    :class="[
      `repo-button--${props.variant}`,
      `repo-button--${props.tone}`,
      `repo-button--${props.size}`,
      { 'repo-button--icon-only': props.size === 'icon' && !slots.default },
    ]"
    :type="props.type"
    :disabled="props.disabled"
  >
    <span v-if="slots.leading" class="repo-button__icon"><slot name="leading" /></span>
    <slot />
    <span v-if="slots.trailing" class="repo-button__icon"><slot name="trailing" /></span>
  </button>
</template>

<style scoped>
.repo-button {
  display: inline-flex;
  min-height: 2.25rem;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: 0.5rem 0.8125rem;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition:
    border-color var(--duration-fast) var(--ease-standard),
    background-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard),
    box-shadow var(--duration-fast) var(--ease-standard);
}

.repo-button:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}

.repo-button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.repo-button--outline.repo-button--neutral {
  border-color: var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-text-secondary);
}

.repo-button--outline.repo-button--neutral:hover:not(:disabled) {
  background: var(--color-surface-muted);
  color: var(--color-text-primary);
}

.repo-button--solid.repo-button--primary {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: var(--color-on-primary);
}

.repo-button--solid.repo-button--primary:hover:not(:disabled) {
  border-color: var(--color-primary-hover);
  background: var(--color-primary-hover);
}

.repo-button--outline.repo-button--primary,
.repo-button--ghost.repo-button--primary {
  border-color: var(--color-primary-border);
  background: var(--color-surface);
  color: var(--color-primary);
}

.repo-button--outline.repo-button--primary:hover:not(:disabled),
.repo-button--ghost.repo-button--primary:hover:not(:disabled),
.repo-button--soft.repo-button--primary {
  border-color: transparent;
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
}

.repo-button--solid.repo-button--danger {
  border-color: var(--color-error);
  background: var(--color-error);
  color: var(--color-on-error);
}

.repo-button--solid.repo-button--danger:hover:not(:disabled) {
  border-color: var(--color-error-hover);
  background: var(--color-error-hover);
}

.repo-button--outline.repo-button--danger {
  border-color: var(--color-error-border);
  background: var(--color-surface);
  color: var(--color-error);
}

.repo-button--outline.repo-button--danger:hover:not(:disabled),
.repo-button--soft.repo-button--danger {
  border-color: transparent;
  background: var(--color-error-soft);
  color: var(--color-error);
}

.repo-button--ghost.repo-button--neutral {
  border-color: transparent;
  background: transparent;
  color: var(--color-text-secondary);
}

.repo-button--ghost.repo-button--neutral:hover:not(:disabled),
.repo-button--soft.repo-button--neutral {
  border-color: transparent;
  background: var(--color-control-hover);
  color: var(--color-text-primary);
}

.repo-button--sm {
  min-height: 1.875rem;
  padding: 0.375rem 0.625rem;
  font-size: var(--font-size-xs);
}

.repo-button--icon {
  width: 2.25rem;
  min-width: 2.25rem;
  height: 2.25rem;
  padding: 0;
}

.repo-button--icon.repo-button--sm {
  width: 1.875rem;
  min-width: 1.875rem;
  height: 1.875rem;
}

.repo-button__icon,
.repo-button__icon :deep(svg) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.repo-button__icon :deep(svg) {
  width: 1rem;
  height: 1rem;
}

@media (prefers-reduced-motion: reduce) {
  .repo-button {
    transition: none;
  }
}
</style>
