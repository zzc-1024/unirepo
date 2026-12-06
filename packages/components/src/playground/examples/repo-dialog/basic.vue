<script setup lang="ts">
import { RepoButton, RepoDialog, RepoInput, RepoSelect } from '@repo/components';
import { ref } from 'vue';

defineOptions({ name: 'RepoDialogBasicExample' });

const email = ref('member@example.com');
const role = ref('editor');
const roles = [
  { value: 'editor', label: '编辑者' },
  { value: 'viewer', label: '浏览者' },
  { value: 'admin', label: '管理员' },
];
</script>

<template>
  <div class="dialog-stage">
    <div class="stage-copy">
      <span class="stage-kicker">Workspace</span>
      <h4>邀请团队成员协作</h4>
      <p>打开对话框后，可通过 Esc、遮罩或关闭按钮关闭。</p>
    </div>

    <RepoDialog title="邀请团队成员" description="邀请发送后，成员将通过邮件加入当前工作区。">
      <template #trigger>
        <RepoButton variant="solid" tone="primary">
          <template #leading>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 4v12M4 10h12" />
            </svg>
          </template>
          邀请成员
        </RepoButton>
      </template>

      <template #icon>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path
            d="M8.5 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 16c.5-2.8 2.3-4.2 5.5-4.2 1.7 0 3 .4 4 1.2M15.5 8v5M13 10.5h5"
          />
        </svg>
      </template>

      <div class="invite-form">
        <RepoInput
          v-model="email"
          label="成员邮箱"
          type="email"
          description="可输入企业邮箱或常用协作邮箱。"
        />
        <RepoSelect v-model="role" class="field-role" label="工作区角色" :items="roles" />
      </div>

      <template #footer="{ close }">
        <RepoButton @click="close">取消</RepoButton>
        <RepoButton variant="solid" tone="primary" @click="close">发送邀请</RepoButton>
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
  gap: 32px;
  padding: 36px 40px;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background:
    linear-gradient(135deg, var(--color-primary-soft), var(--color-surface)),
    var(--color-surface-muted);
}

.stage-copy {
  max-width: 390px;
}

.stage-kicker {
  color: var(--color-primary-hover);
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.stage-copy h4 {
  margin: 10px 0 8px;
  color: var(--color-text-primary);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.stage-copy p {
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 13px;
  line-height: 1.7;
}

.dialog-stage svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1.6;
}

.invite-form {
  display: grid;
}

.field-role {
  margin-top: 18px;
}

@media (max-width: 640px) {
  .dialog-stage {
    min-height: 280px;
    align-items: flex-start;
    flex-direction: column;
    padding: 28px 24px;
  }
}
</style>
