<script setup lang="ts">
import { RepoButton, RepoToastProvider } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoToastManagerExample' });

const actionStatus = ref('尚未执行撤销');
</script>

<template>
  <RepoToastProvider v-slot="{ toast }" :duration="4200">
    <div class="toast-stage">
      <div class="toast-stage__copy">
        <span>NOTIFICATION CENTER</span>
        <h4>发布状态</h4>
        <p>通知会暂停于悬停、焦点和窗口失焦，可使用 F8 快速聚焦通知区。</p>
      </div>
      <div class="toast-actions">
        <RepoButton
          variant="solid"
          tone="primary"
          @click="
            toast.add({
              title: '部署已完成',
              description: 'Production 环境正在使用 build #1842。',
              status: 'success',
            })
          "
        >
          成功通知
        </RepoButton>
        <RepoButton
          @click="
            toast.add({
              title: '更改已保存',
              description: '通知偏好已同步到当前工作区。',
              actionProps: {
                label: '撤销',
                altText: '撤销通知偏好更改',
                onClick: () => (actionStatus = '已撤销最近一次更改'),
              },
            })
          "
        >
          带操作通知
        </RepoButton>
        <RepoButton
          tone="danger"
          @click="
            toast.add({
              title: '同步失败',
              description: '网络恢复后可以重试，当前内容未丢失。',
              status: 'error',
              duration: 6500,
            })
          "
        >
          错误通知
        </RepoButton>
      </div>
      <output>{{ actionStatus }}</output>
    </div>
  </RepoToastProvider>
</template>

<style scoped>
.toast-stage {
  display: grid;
  min-height: 260px;
  align-content: center;
  gap: 22px;
  padding: 32px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background:
    radial-gradient(circle at 80% 0, var(--color-primary-soft), transparent 40%),
    var(--color-surface);
}

.toast-stage__copy > span {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.toast-stage h4 {
  margin: 7px 0 0;
  color: var(--color-text-primary);
  font-size: 18px;
}

.toast-stage p {
  max-width: 560px;
  margin: 7px 0 0;
  color: var(--color-text-secondary);
  font-size: 12px;
  line-height: 1.7;
}

.toast-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.toast-stage output {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: 10px;
}
</style>
