/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const normalizedCurrent = typeof current === 'string'
    ? current.trim().toLowerCase()
    : 'all';
  const selected = ['all', 'active', 'done'].includes(normalizedCurrent)
    ? normalizedCurrent
    : 'all';
  const allCount = tasks.length;
  const activeCount = tasks.filter(task => task.done !== true).length;
  const doneCount = tasks.filter(task => task.done === true).length;
  const tabs = [
    ['all', `Tất cả (${allCount})`],
    ['active', `Đang làm (${activeCount})`],
    ['done', `Đã xong (${doneCount})`],
  ];

  return tabs
    .map(([status, label]) => status === selected ? `[${label}]` : label)
    .join(' · ');
}
module.exports = { renderTabs };
