import { defineAsyncComponent, type Component } from 'vue';

import type { DocsPage, DocsPageGroup } from './types';

const pageModules = import.meta.glob<{ default: Component }>('./pages/*.vue');

function loadPage(path: string): Component {
  const loader = pageModules[path];
  if (!loader) throw new Error(`Playground page not found: ${path}`);
  return defineAsyncComponent(loader);
}

const overview: DocsPage = {
  id: 'overview',
  title: '快速开始',
  summary: '浏览组件与交互示例',
  component: loadPage('./pages/OverviewPage.vue'),
};

const components: DocsPage[] = [
  {
    id: 'repo-button',
    title: 'RepoButton 按钮',
    summary: '语义颜色、主题化变体与操作状态',
    component: loadPage('./pages/RepoButtonPage.vue'),
  },
  {
    id: 'repo-input',
    title: 'RepoInput 输入框',
    summary: '主题化标签、说明、图标与聚焦状态',
    component: loadPage('./pages/RepoInputPage.vue'),
  },
  {
    id: 'chat-panel',
    title: 'ChatPanel 聊天面板',
    summary: '消息列表、输入框和流式交互',
    component: loadPage('./pages/ChatPanelPage.vue'),
    badge: 'Chat',
  },
  {
    id: 'window-pane',
    title: 'WindowPane 桌面窗口',
    summary: '可拖拽、缩放、最大化的窗口容器',
    component: loadPage('./pages/WindowPanePage.vue'),
  },
  {
    id: 'desktop-view',
    title: 'DesktopView 桌面视图',
    summary: '应用图标选择和双击打开',
    component: loadPage('./pages/DesktopViewPage.vue'),
  },
  {
    id: 'web-layout',
    title: 'WebLayout 网页布局',
    summary: '响应式侧栏、打开页签与后台页面',
    component: loadPage('./pages/WebLayoutPage.vue'),
  },
  {
    id: 'repo-dialog',
    title: 'RepoDialog 对话框',
    summary: '模态内容、聚焦交互与操作确认',
    component: loadPage('./pages/RepoDialogPage.vue'),
  },
  {
    id: 'repo-context-menu',
    title: 'RepoContextMenu 上下文菜单',
    summary: '右键、长按、子菜单与勾选操作',
    component: loadPage('./pages/RepoContextMenuPage.vue'),
  },
  {
    id: 'repo-splitter',
    title: 'RepoSplitter 分割面板',
    summary: '可调整、可折叠的面板布局',
    component: loadPage('./pages/RepoSplitterPage.vue'),
  },
  {
    id: 'repo-pagination',
    title: 'RepoPagination 分页',
    summary: '页码、省略号和首尾导航',
    component: loadPage('./pages/RepoPaginationPage.vue'),
  },
  {
    id: 'repo-editable',
    title: 'RepoEditable 可编辑文本',
    summary: '预览、编辑、保存与取消状态',
    component: loadPage('./pages/RepoEditablePage.vue'),
  },
  {
    id: 'repo-checkbox',
    title: 'RepoCheckbox 复选框',
    summary: '三态选择、标签与自定义提交值',
    component: loadPage('./pages/RepoCheckboxPage.vue'),
  },
  {
    id: 'repo-switch',
    title: 'RepoSwitch 开关',
    summary: '即时设置与自定义布尔语义',
    component: loadPage('./pages/RepoSwitchPage.vue'),
  },
  {
    id: 'repo-toggle',
    title: 'RepoToggle 切换按钮',
    summary: '独立按压状态和工具按钮',
    component: loadPage('./pages/RepoTogglePage.vue'),
  },
  {
    id: 'repo-toggle-group',
    title: 'RepoToggleGroup 切换组',
    summary: '单选或多选按压工具',
    component: loadPage('./pages/RepoToggleGroupPage.vue'),
  },
  {
    id: 'repo-slider',
    title: 'RepoSlider 滑块',
    summary: '单值、区间与纵向调节',
    component: loadPage('./pages/RepoSliderPage.vue'),
  },
  {
    id: 'repo-tabs',
    title: 'RepoTabs 标签页',
    summary: '水平、纵向与手动激活面板',
    component: loadPage('./pages/RepoTabsPage.vue'),
  },
  {
    id: 'repo-number-field',
    title: 'RepoNumberField 数字输入',
    summary: '步进、范围、货币与百分比格式',
    component: loadPage('./pages/RepoNumberFieldPage.vue'),
  },
  {
    id: 'repo-pin-input',
    title: 'RepoPinInput 验证码',
    summary: '逐位输入、粘贴与 OTP',
    component: loadPage('./pages/RepoPinInputPage.vue'),
  },
  {
    id: 'repo-combobox',
    title: 'RepoCombobox 组合框',
    summary: '搜索、过滤、分组与多选',
    component: loadPage('./pages/RepoComboboxPage.vue'),
  },
  {
    id: 'repo-select',
    title: 'RepoSelect 选择器',
    summary: '分组、单选和多选弹出列表',
    component: loadPage('./pages/RepoSelectPage.vue'),
  },
  {
    id: 'repo-tag-group',
    title: 'RepoTagGroup 标签组',
    summary: '选择、删除与键盘导航',
    component: loadPage('./pages/RepoTagGroupPage.vue'),
  },
  {
    id: 'repo-toast',
    title: 'RepoToast 通知',
    summary: '临时状态、动作和 Promise 通知',
    component: loadPage('./pages/RepoToastPage.vue'),
  },
  {
    id: 'repo-toolbar',
    title: 'RepoToolbar 工具栏',
    summary: '按钮、链接与切换工具导航',
    component: loadPage('./pages/RepoToolbarPage.vue'),
  },
  {
    id: 'repo-listbox',
    title: 'RepoListbox 列表选择',
    summary: '分组、禁用项和自定义选项模板',
    component: loadPage('./pages/RepoListboxPage.vue'),
  },
  {
    id: 'repo-table',
    title: 'RepoTable 数据表格',
    summary: '类型安全列配置和自定义单元格',
    component: loadPage('./pages/RepoTablePage.vue'),
  },
];

export const docsPages = [overview, ...components];

export const pageGroups: DocsPageGroup[] = [
  { title: '开始使用', pages: [overview] },
  { title: '基础组件', pages: components },
];
