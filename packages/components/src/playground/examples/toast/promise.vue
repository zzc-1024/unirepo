<script setup lang="ts">
import { RepoButton, RepoToastProvider } from '@repo/components';

defineOptions({ name: 'RepoToastPromiseExample' });

function upload(): Promise<{ file: string }> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve({ file: 'release-notes.pdf' }), 1800);
  });
}
</script>

<template>
  <RepoToastProvider v-slot="{ toast }" :duration="5200" :limit="2" :viewport-hotkey="['F9']">
    <div class="upload-card">
      <div class="upload-file">
        <span aria-hidden="true">PDF</span>
        <div>
          <strong>release-notes.pdf</strong>
          <small>1.8 MB · 等待上传</small>
        </div>
      </div>
      <RepoButton
        variant="solid"
        tone="primary"
        @click="
          toast.promise(upload(), {
            loading: {
              title: '正在上传',
              description: 'release-notes.pdf 正在同步到工作区。',
            },
            success: (result) => ({
              title: '上传完成',
              description: `${result.file} 已可供团队下载。`,
              status: 'success',
            }),
            error: {
              title: '上传失败',
              description: '请检查网络后重试。',
              status: 'error',
            },
          })
        "
      >
        开始上传
      </RepoButton>
    </div>
  </RepoToastProvider>
</template>

<style scoped>
.upload-card {
  display: flex;
  width: min(100%, 560px);
  min-height: 220px;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin: 0 auto;
  padding: 28px;
  border: 1px solid var(--color-border);
  border-radius: 7px;
  background: var(--color-surface);
}

.upload-file {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 13px;
}

.upload-file > span {
  display: grid;
  width: 44px;
  height: 50px;
  place-items: center;
  border: 1px solid var(--color-error-border);
  border-radius: 5px;
  background: var(--color-error-soft);
  color: var(--color-error);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
}

.upload-file strong,
.upload-file small {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.upload-file strong {
  color: var(--color-text-primary);
  font-size: 13px;
}

.upload-file small {
  margin-top: 5px;
  color: var(--color-text-muted);
  font-size: 10px;
}

.upload-card > .repo-button {
  flex: 0 0 auto;
}

@media (max-width: 520px) {
  .upload-card {
    align-items: stretch;
    flex-direction: column;
  }
}
</style>
