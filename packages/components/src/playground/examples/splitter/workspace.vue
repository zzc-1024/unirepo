<script setup lang="ts">
import { RepoButton, RepoSplitter, RepoSplitterHandle, RepoSplitterPanel } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoSplitterWorkspaceExample' });

const layout = ref<number[]>([28, 72]);
</script>

<template>
  <div class="splitter-card">
    <RepoSplitter
      class="workspace-splitter"
      direction="horizontal"
      auto-save-id="repo-components-workspace"
      @layout="layout = $event"
    >
      <RepoSplitterPanel class="explorer-panel" :default-size="28" :min-size="18" :max-size="42">
        <div class="panel-heading">
          <span>EXPLORER</span>
          <RepoButton variant="ghost" size="icon" aria-label="新建文件">+</RepoButton>
        </div>
        <ul class="file-tree">
          <li class="file-tree__folder">src</li>
          <li>App.vue</li>
          <li class="file-tree__active">Workspace.vue</li>
          <li>router.ts</li>
          <li class="file-tree__folder">public</li>
        </ul>
      </RepoSplitterPanel>

      <RepoSplitterHandle aria-label="调整资源管理器与编辑器" />

      <RepoSplitterPanel class="editor-panel" :default-size="72" :min-size="34">
        <div class="editor-tabs">
          <span>Workspace.vue</span>
          <span class="editor-tab__dot"></span>
        </div>
        <pre><code><span class="code-muted">&lt;template&gt;</span>
  &lt;RepoSplitter direction="horizontal"&gt;
    &lt;RepoSplitterPanel&gt;侧栏&lt;/RepoSplitterPanel&gt;
    &lt;RepoSplitterHandle /&gt;
    &lt;RepoSplitterPanel&gt;编辑区&lt;/RepoSplitterPanel&gt;
  &lt;/RepoSplitter&gt;
<span class="code-muted">&lt;/template&gt;</span></code></pre>
      </RepoSplitterPanel>
    </RepoSplitter>

    <div class="splitter-readout" aria-live="polite">
      左侧 {{ Math.round(layout[0] ?? 28) }}% · 右侧 {{ Math.round(layout[1] ?? 72) }}%
    </div>
  </div>
</template>

<style scoped>
.splitter-card {
  overflow: hidden;
  border: 1px solid var(--color-border-strong);
  border-radius: 6px;
  background: var(--color-surface);
}

.workspace-splitter {
  height: 300px;
}

.explorer-panel {
  background: var(--color-surface-muted);
}

.panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 38px;
  padding: 0 12px;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.file-tree {
  margin: 0;
  padding: 8px;
  list-style: none;
}

.file-tree li {
  padding: 6px 12px 6px 24px;
  border-radius: 3px;
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: 11px;
}

.file-tree .file-tree__folder {
  padding-left: 12px;
  color: var(--color-text-primary);
  font-weight: 600;
}

.file-tree__active {
  background: var(--color-primary-soft);
  color: var(--color-primary-hover);
}

.editor-panel {
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
}

.editor-tabs {
  display: flex;
  min-height: 38px;
  align-items: center;
  gap: 8px;
  padding: 0 14px;
  border-bottom: 1px solid var(--color-border-strong);
  background: var(--color-surface-raised);
  color: var(--color-text-secondary);
  font-size: 11px;
}

.editor-tab__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-warning);
}

.editor-panel pre {
  flex: 1;
  margin: 0;
  overflow: auto;
  padding: 18px 20px;
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.8;
}

.code-muted {
  color: var(--color-text-muted);
}

.splitter-readout {
  padding: 8px 12px;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 10px;
  text-align: right;
}
</style>
