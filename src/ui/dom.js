/** Creates an element. Text is always set as text, never as HTML. */
export function h(tag, { class: className, text, on = {}, ...attributes } = {}, ...children) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  for (const [name, listener] of Object.entries(on)) element.addEventListener(name, listener);
  element.append(...children);
  return element;
}

export const button = (label, onClick, className = 'button') =>
  h('button', { type: 'button', class: className, text: label, on: { click: onClick } });

export const rupees = (amount) => `Rs. ${amount.toLocaleString('en-IN')}`;
