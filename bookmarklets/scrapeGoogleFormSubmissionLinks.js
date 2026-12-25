javascript:(()=>{
  const $ = s => document.querySelector(s);
  const seePreviousResponse = $('a[href*="viewanalytics"]');
  const editYourResponse = $('a[href*="edit"]');
  const submitAnotherResponse = $('a[href*="viewform"]:not([href*="edit"])');
  const textToClipboard = `${location.href}\n\n${seePreviousResponse.innerText}: \n${seePreviousResponse.href}\n\n${editYourResponse.innerText}: \n${editYourResponse.href}\n\n${submitAnotherResponse.innerText}: \n${submitAnotherResponse.href}`;
  copy(textToClipboard);
  function copy(text) {
    var textarea = document.createElement("textarea");
    selection = document.getSelection();
    textarea.textContent = text;
    document.body.appendChild(textarea);
    selection.removeAllRanges();
    textarea.select();
    document.execCommand("copy");
    selection.removeAllRanges();
    document.body.removeChild(textarea);
    alert(`Copied to clipboard:\n\n${text}`);
  }
})();
