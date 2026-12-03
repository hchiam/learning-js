javascript:(()=>{
  const css = `
:where(
img,
svg,
canvas,
button,
):not([data-test="hint-popover"]):not([aria-disabled="true"]):hover {
  transform: scale(1.1) rotate(3deg) !important;
  transition: transform 0.1s !important;
  z-index: 1;
}

:where(
[role],
img,
svg,
canvas,
button,
h1,
[aria-label],
label[lang] span
):not([data-test="hint-popover"]):not([aria-disabled="true"]):hover {
  --x: 1px;
  --c: cyan;
  filter:
    drop-shadow(var(--x) 0 var(--c))
    drop-shadow(calc(-1*var(--x)) 0 var(--c))
    drop-shadow(0 var(--x) var(--c))
    drop-shadow(0 calc(-1*var(--x)) var(--c))
    !important;

  &, span {
    /* cursor: pointer !important; */
  }
}`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
})();

