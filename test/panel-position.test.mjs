import assert from 'node:assert/strict';
import { test } from 'node:test';
import { positionPanel } from '../src/client/utils/panel-position.ts';

const viewport = { left: 0, top: 0, width: 1200, height: 900 };
const anchor = { left: 32, right: 72, top: 800, bottom: 830 };

function inside(panel, view) {
  assert.ok(panel.left >= view.left + 12);
  assert.ok(panel.top >= view.top + 12);
  assert.ok(panel.left + panel.width <= view.left + view.width - 12);
  assert.ok(panel.top + panel.height <= view.top + view.height - 12);
}

test('靠左的词库按钮展开后，面板仍完整留在屏幕内', () => {
  const panel = positionPanel(anchor, viewport, 400, 350);
  assert.deepEqual(panel, { left: 12, top: 446, width: 400, height: 350 });
});

test('靠右时收回面板，保留配置宽度', () => {
  const panel = positionPanel({ ...anchor, left: 1150, right: 1190 }, viewport, 400, 350);
  assert.equal(panel.left, 788);
  assert.equal(panel.width, 400);
  inside(panel, viewport);
});

test('上方不足时在按钮下方展开', () => {
  const panel = positionPanel({ ...anchor, top: 20, bottom: 50 }, viewport, 400, 350);
  assert.equal(panel.top, 54);
  assert.equal(panel.height, 350);
});

test('窄屏与超高配置按可用空间收缩，面板仍贴近按钮', () => {
  const view = { left: 0, top: 0, width: 320, height: 400 };
  const panel = positionPanel({ left: 12, right: 42, top: 340, bottom: 370 }, view, 700, 1000);
  assert.deepEqual(panel, { left: 12, top: 12, width: 296, height: 324 });
});

test('软键盘和页面缩放使用可视视口的尺寸与偏移', () => {
  const view = { left: 80, top: 120, width: 360, height: 300 };
  const panel = positionPanel({ left: 100, right: 140, top: 350, bottom: 380 }, view, 400, 500);
  inside(panel, view);
  assert.equal(panel.width, 336);
  assert.equal(panel.height, 214);
});

test('窗口和锚点变化后重新计算位置，不保留旧坐标', () => {
  const first = positionPanel(anchor, viewport, 400, 350);
  const second = positionPanel({ left: 400, right: 440, top: 300, bottom: 330 }, { ...viewport, height: 450 }, 400, 350);
  assert.notEqual(first.left, second.left);
  assert.notEqual(first.top, second.top);
  inside(second, { ...viewport, height: 450 });
});

test('锚点在视口边缘或滚出视口时，面板边界始终有界', () => {
  for (const width of [240, 320, 768, 1440]) {
    for (const height of [180, 400, 900]) {
      const view = { left: 25, top: 60, width, height };
      for (const x of [-100, 0, width / 2, width + 100]) {
        for (const y of [-100, 0, height / 2, height + 100]) {
          const panel = positionPanel({ left: x, right: x + 40, top: y, bottom: y + 28 }, view, 600, 800);
          assert.ok(panel.width >= 0 && panel.height >= 0);
          inside(panel, view);
        }
      }
    }
  }
});
