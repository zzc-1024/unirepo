<script setup lang="ts">
import { RepoButton } from '@repo/components';

defineOptions({ name: 'RepoButtonThemesExample' });
</script>

<template>
  <div class="button-stage">
    <div class="button-row">
      <RepoButton variant="solid" tone="primary">主要操作</RepoButton>
      <RepoButton tone="primary">辅助操作</RepoButton>
      <RepoButton variant="soft" tone="primary">柔和操作</RepoButton>
      <RepoButton variant="ghost">文字操作</RepoButton>
      <RepoButton variant="solid" tone="danger">删除项目</RepoButton>
      <RepoButton disabled>不可用</RepoButton>
    </div>
    <p>按钮颜色、焦点环和悬停状态均由当前主题的语义令牌控制。</p>
  </div>
</template>

<style scoped>
.button-stage {
  display: grid;
  min-height: 180px;
  place-content: center;
  gap: 20px;
  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface-muted);
}

.button-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.button-stage p {
  margin: 0;
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
  text-align: center;
}
</style>
