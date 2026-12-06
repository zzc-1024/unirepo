<script setup lang="ts">
import { RepoButton, RepoCheckbox, RepoPagination } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoPaginationCompactExample' });

const page = ref(8);
const disabled = ref(false);
const total = ref(258);
</script>

<template>
  <div class="logs-stage">
    <div class="logs-toolbar">
      <div>
        <span class="logs-kicker">AUDIT TRAIL</span>
        <h4>操作日志</h4>
      </div>
      <div class="logs-controls">
        <RepoButton
          variant="outline"
          tone="primary"
          size="sm"
          @click="total = total === 258 ? 36 : 258"
        >
          {{ total === 258 ? '筛选近 3 页' : '恢复全部日志' }}
        </RepoButton>
        <RepoCheckbox v-model="disabled" label="模拟加载" size="sm" />
      </div>
    </div>

    <div v-for="index in 3" :key="index" class="log-row">
      <code>#{{ String((page - 1) * 12 + index).padStart(4, '0') }}</code>
      <span>{{ index === 1 ? '更新工作区设置' : index === 2 ? '创建部署' : '邀请新成员' }}</span>
      <time>今天 · 09:{{ String(40 - index).padStart(2, '0') }}</time>
    </div>

    <div class="logs-footer">
      <RepoPagination
        v-model:page="page"
        :total="total"
        :items-per-page="12"
        :sibling-count="2"
        :disabled="disabled"
        clamp-page
        show-first-last
        show-edges
        size="sm"
        aria-label="操作日志分页"
      >
        <template #summary="{ page: currentPage, pageCount }">
          <span
            >{{ (currentPage - 1) * 12 + 1 }}–{{ Math.min(currentPage * 12, total) }} /
            {{ total }}，共 {{ pageCount }} 页</span
          >
        </template>
      </RepoPagination>
    </div>
  </div>
</template>

<style scoped>
.logs-stage {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-surface);
}

.logs-toolbar {
  display: flex;
  min-height: 78px;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 15px 20px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface-muted);
}

.logs-kicker {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.logs-toolbar h4 {
  margin: 5px 0 0;
  color: var(--color-text-primary);
  font-size: 15px;
}

.logs-controls {
  display: flex;
  align-items: center;
  gap: 6px;
}

.logs-controls {
  gap: 12px;
}

.log-row {
  display: grid;
  grid-template-columns: 70px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  min-height: 48px;
  padding: 10px 20px;
  border-bottom: 1px solid var(--color-border);
}

.log-row code {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 10px;
}

.log-row span {
  color: var(--color-text-primary);
  font-size: 12px;
}

.log-row time {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 9px;
}

.logs-footer {
  display: flex;
  justify-content: flex-end;
  padding: 14px 16px;
}

.logs-footer :deep(span) {
  font-size: 10px;
}

@media (max-width: 640px) {
  .log-row {
    grid-template-columns: 58px minmax(0, 1fr);
  }

  .log-row time {
    display: none;
  }

  .logs-footer {
    justify-content: flex-start;
  }
}
</style>
