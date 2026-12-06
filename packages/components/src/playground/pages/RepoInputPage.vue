<script setup lang="ts">
import ComponentDocLayout from '../components/ComponentDocLayout.vue';
import { createExample } from '../examples';
import type { ReferenceItem } from '../types';

const examples = [
  createExample(
    'input/search.vue',
    '主题化搜索输入',
    '标签、说明与图标插槽共同使用同一套主题令牌。',
  ),
];

const props: ReferenceItem[] = [
  { name: 'modelValue', type: 'string | number | null', description: '受控输入值。' },
  { name: 'label', type: 'string', description: '可见字段标签。' },
  { name: 'description', type: 'string', description: '字段说明，自动关联给输入框。' },
  { name: 'placeholder', type: 'string', description: '输入提示。' },
  {
    name: 'type',
    type: "'text' | 'search' | 'email' | 'password' | 'url' | 'tel' | 'number'",
    description: '原生输入类型。',
    defaultValue: "'text'",
  },
  { name: 'disabled', type: 'boolean', description: '是否禁用。', defaultValue: 'false' },
  { name: 'readonly', type: 'boolean', description: '是否只读。', defaultValue: 'false' },
  { name: 'compact', type: 'boolean', description: '是否使用紧凑尺寸。', defaultValue: 'false' },
];

const events: ReferenceItem[] = [
  {
    name: 'update:modelValue',
    type: '(value: string) => void',
    description: '输入值变化时触发。',
  },
];

const slots: ReferenceItem[] = [
  { name: 'leading', type: 'void', description: '输入框前置内容或图标。' },
  { name: 'trailing', type: 'void', description: '输入框后置内容或快捷键。' },
];
</script>

<template>
  <ComponentDocLayout
    title="RepoInput 输入框"
    summary="用于文本、搜索、邮箱与其他单行输入场景。"
    description="RepoInput 提供一致的标签、说明、前后置插槽和聚焦表现，并通过语义主题令牌自动适配当前主题。"
    import-path="import { RepoInput } from '@repo/components';"
    :examples="examples"
    :props="props"
    :events="events"
    :slots="slots"
  />
</template>
