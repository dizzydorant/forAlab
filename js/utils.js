export function el(tag, className = "", text = "", ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== "") node.textContent = String(text);
  if (children.length) node.append(...children);
  return node;
}

export function formatSpaceNum(num) {
  return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
