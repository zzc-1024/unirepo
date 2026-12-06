<script setup lang="ts">
import { RepoInput } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoInputSearchExample' });

const query = ref('');
</script>

<template>
  <div class="input-stage">
    <RepoInput
      v-model="query"
      label="组件检索"
      type="search"
      placeholder="输入组件名称"
      description="输入框边框、占位符与聚焦效果会随主题切换。"
    >
      <template #leading>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.2 4.2" />
        </svg>
      </template>
    </RepoInput>
    <output>{{ query ? `正在检索：${query}` : '等待输入' }}</output>
  </div>
</template>

<style scoped>
.input-stage {
  display: grid;
  width: min(100%, 420px);
  min-height: 180px;
  align-content: center;
  gap: 16px;
  margin: 0 auto;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.input-stage svg {
  stroke-linecap: round;
  stroke-width: 1.6;
}

.input-stage output {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--font-size-xs);
}
</style>
