<script setup lang="ts">
import { RepoButton, RepoSplitter, RepoSplitterHandle, RepoSplitterPanel } from '@repo/components';

defineOptions({ name: 'RepoSplitterCollapsibleExample' });
</script>

<template>
  <div class="vertical-splitter">
    <RepoSplitter direction="vertical">
      <RepoSplitterPanel class="activity-panel" :default-size="68" :min-size="34">
        <div class="activity-heading">
          <div>
            <span class="activity-kicker">LIVE OUTPUT</span>
            <h4>构建任务</h4>
          </div>
          <span class="activity-status">运行中</span>
        </div>
        <div class="build-log">
          <p><time>09:42:18</time><span>transforming modules</span><b>3484</b></p>
          <p><time>09:42:20</time><span>rendering client chunks</span><b>done</b></p>
          <p><time>09:42:21</time><span>optimizing assets</span><b>done</b></p>
        </div>
      </RepoSplitterPanel>

      <RepoSplitterHandle aria-label="调整输出与检查面板" />

      <RepoSplitterPanel
        class="checks-panel"
        :default-size="32"
        :min-size="20"
        :max-size="48"
        :collapsed-size="16"
        collapsible
      >
        <template #default="{ isCollapsed, collapse, expand }">
          <div class="checks-heading">
            <span>检查结果</span>
            <RepoButton size="sm" @click="isCollapsed ? expand() : collapse()">
              {{ isCollapsed ? '展开面板' : '折叠面板' }}
            </RepoButton>
          </div>
          <div v-if="!isCollapsed" class="checks-body">
            <span class="check-pass">✓</span>
            <div>
              <strong>类型检查通过</strong>
              <p>未发现新增类型错误。</p>
            </div>
          </div>
        </template>
      </RepoSplitterPanel>
    </RepoSplitter>
  </div>
</template>

<style scoped>
.vertical-splitter {
  height: 300px;
  overflow: hidden;
  border: 1px solid var(--color-border-strong);
  border-radius: 6px;
}

.activity-panel {
  background: var(--color-surface);
}

.activity-heading,
.checks-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 58px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-border);
}

.activity-kicker {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.activity-heading h4 {
  margin: 3px 0 0;
  color: var(--color-text-primary);
  font-size: 14px;
}

.activity-status {
  padding: 3px 7px;
  border-radius: 999px;
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
  font-size: 10px;
}

.build-log {
  padding: 10px 16px;
  background: var(--color-surface);
}

.build-log p {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  gap: 12px;
  margin: 0;
  padding: 7px 0;
  border-bottom: 1px solid var(--color-border-strong);
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: 10px;
}

.build-log time {
  color: var(--color-text-muted);
}

.build-log b {
  color: var(--color-primary);
  font-weight: 500;
}

.checks-panel {
  background: var(--color-surface-muted);
}

.checks-heading {
  min-height: 40px;
  padding-block: 8px;
  color: var(--color-text-primary);
  font-size: 12px;
  font-weight: 600;
}

.checks-body {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
}

.check-pass {
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 12px;
}

.checks-body strong {
  color: var(--color-text-primary);
  font-size: 11px;
}

.checks-body p {
  margin: 3px 0 0;
  color: var(--color-text-muted);
  font-size: 10px;
}
</style>
