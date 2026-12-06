<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'button/themes.vue',
    '主题化操作',
    '同一个组件通过变体与语义颜色适配当前浅色或深色主题。',
  ),
];

const props: ReferenceItem[] = [
  {
    name: 'variant',
    type: "'solid' | 'outline' | 'soft' | 'ghost'",
    description: '按钮视觉层级。',
    defaultValue: "'outline'",
  },
  {
    name: 'tone',
    type: "'neutral' | 'primary' | 'danger'",
    description: '按钮语义颜色。',
    defaultValue: "'neutral'",
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'icon'",
    description: '按钮尺寸或图标按钮模式。',
    defaultValue: "'md'",
  },
  { name: 'disabled', type: 'boolean', description: '是否禁用按钮。', defaultValue: 'false' },
  {
    name: 'type',
    type: "'button' | 'submit' | 'reset'",
    description: '原生按钮类型。',
    defaultValue: "'button'",
  },
];

const events: ReferenceItem[] = [];
const slots: ReferenceItem[] = [
  { name: 'leading', type: 'void', description: '位于文案前的图标。' },
  { name: 'default', type: 'void', description: '按钮文案或主要内容。' },
  { name: 'trailing', type: 'void', description: '位于文案后的图标。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoButton 按钮"
    summary="用于页面、表单和工具栏中的主题化操作。"
    description="RepoButton 将尺寸、颜色与交互状态映射到设计系统语义令牌，所有变体均可由浅色、深色及后续主题统一定制。"
    import-path="import { RepoButton } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
