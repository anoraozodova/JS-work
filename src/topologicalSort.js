/**
 * Расставляет задачи так, чтобы зависимости шли раньше.
 * dependencies: { суп: ['вода'] } — «суп» зависит от «вода».
 */
export function topologicalSort(dependencies) {
  const order = [];
  const states = new Map();

  function visit(task) {
    if (states.get(task) === 'done') return;
    if (states.get(task) === 'active') throw new Error(`Циклическая зависимость: ${task}`);
    states.set(task, 'active');
    for (const dependency of dependencies[task] ?? []) visit(dependency);
    states.set(task, 'done');
    order.push(task);
  }

  Object.keys(dependencies).forEach(visit);
  return order;
}
