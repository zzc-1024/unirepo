<script setup lang="ts">
import { RepoButton, RepoCheckbox, RepoDialog } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoDialogControlledExample' });

const open = ref(false);
const confirmed = ref(false);
const archived = ref(false);

function archiveProject(): void {
  if (!confirmed.value) return;
  archived.value = true;
  confirmed.value = false;
  open.value = false;
}
</script>

<template>
  <div class="dialog-stage">
    <div class="project-card">
      <span class="project-icon" aria-hidden="true">P</span>
      <div>
        <strong>Project Atlas</strong>
        <span>{{ archived ? '已归档' : '生产环境 · 12 位成员' }}</span>
      </div>
      <span class="project-status" :class="{ 'project-status--archived': archived }">
        {{ archived ? 'ARCHIVED' : 'ACTIVE' }}
      </span>
    </div>

    <RepoDialog
      v-model:open="open"
      title="归档 Project Atlas？"
      description="归档后成员仍可读取历史内容，但不能继续提交代码或创建部署。"
      size="sm"
      tone="danger"
    >
      <template #trigger>
        <RepoButton tone="danger" :disabled="archived">
          {{ archived ? '项目已归档' : '归档项目' }}
        </RepoButton>
      </template>

      <template #icon>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 2.8 18 17H2L10 2.8Z" />
          <path d="M10 7.2v4.5M10 14.2v.1" />
        </svg>
      </template>

      <div class="confirm-content">
        <p>此操作不会删除项目或历史数据，你随时可以在归档列表中恢复。</p>
        <RepoCheckbox
          v-model="confirmed"
          class="confirm-check"
          label="我已了解归档后项目将暂停写入"
          size="sm"
        />
      </div>

      <template #footer="{ close }">
        <RepoButton @click="close">取消</RepoButton>
        <RepoButton variant="solid" tone="danger" :disabled="!confirmed" @click="archiveProject">
          确认归档
        </RepoButton>
      </template>
    </RepoDialog>
  </div>
</template>

<style scoped>
.dialog-stage {
  display: flex;
  min-height: 250px;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 32px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface-muted);
}

.project-card {
  display: grid;
  min-width: 0;
  max-width: 420px;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.project-icon {
  display: grid;
  width: 34px;
  height: 34px;
  place-items: center;
  border-radius: 5px;
  background: var(--color-text-primary);
  color: var(--color-on-primary);
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
}

.project-card strong,
.project-card span {
  display: block;
}

.project-card strong {
  color: var(--color-text-primary);
  font-size: 14px;
  font-weight: 600;
}

.project-card > div > span {
  margin-top: 3px;
  color: var(--color-text-muted);
  font-size: 11px;
}

.project-status {
  padding: 3px 6px;
  border-radius: 3px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.06em;
}

.project-status--archived {
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
}

.confirm-content p {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.7;
}

.confirm-check {
  margin-top: 20px;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 5px;
  background: var(--color-surface-muted);
  color: var(--color-text-primary);
  font-size: 12px;
  line-height: 1.5;
}

@media (max-width: 640px) {
  .dialog-stage {
    min-height: 280px;
    align-items: stretch;
    flex-direction: column;
    padding: 24px;
  }

  .project-card {
    max-width: none;
  }
}
</style>
