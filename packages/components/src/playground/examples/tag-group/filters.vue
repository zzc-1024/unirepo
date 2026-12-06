<script setup lang="ts">
import { RepoButton, RepoTagGroup, type RepoTagGroupItem } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoTagGroupFiltersExample' });

const tags = ref<RepoTagGroupItem[]>([
  { value: 'frontend', label: '前端', tone: 'accent' },
  { value: 'backend', label: '后端', tone: 'success' },
  { value: 'design', label: '设计', tone: 'warning' },
  { value: 'urgent', label: '紧急', tone: 'danger' },
]);
const selected = ref<string[]>(['frontend']);

function removeTags(values: string[]): void {
  tags.value = tags.value.filter((tag) => !values.includes(tag.value));
  selected.value = selected.value.filter((value) => !values.includes(value));
}

function resetTags(): void {
  tags.value = [
    { value: 'frontend', label: '前端', tone: 'accent' },
    { value: 'backend', label: '后端', tone: 'success' },
    { value: 'design', label: '设计', tone: 'warning' },
    { value: 'urgent', label: '紧急', tone: 'danger' },
  ];
}
</script>

<template>
  <div class="filter-stage">
    <div class="filter-heading">
      <div>
        <span>ACTIVE FILTERS</span>
        <h4>任务筛选</h4>
      </div>
      <RepoButton size="sm" @click="resetTags">重置标签</RepoButton>
    </div>
    <RepoTagGroup
      v-model="selected"
      :items="tags"
      selection-mode="multiple"
      removable
      aria-label="任务标签筛选"
      @remove="removeTags"
    />
    <p>已选：{{ selected.length ? selected.join(' · ') : '全部任务' }}</p>
  </div>
</template>

<style scoped>
.filter-stage {
  width: min(100%, 620px);
  margin: 0 auto;
  padding: 24px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.filter-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

.filter-heading span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.filter-heading h4 {
  margin: 5px 0 0;
  color: var(--color-text-primary);
  font-size: 16px;
}

.filter-stage p {
  margin: 18px 0 0;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: 10px;
}
</style>
