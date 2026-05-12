chrome.action.onClicked.addListener(async (tab) => {
  // 현재 탭에서 텍스트 추출 함수 실행
  const [{ result }] = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
		const selection = window.getSelection().toString();
		return selection.replace(/^\s+|\s+$/g, '');
	},
  });

  if (result && result.trim().length > 0) {
    // 텍스트가 있으면 데이터 URI를 사용하여 새 탭 생성
    const blob = new Blob([result], { type: 'text/plain;charset=utf-8' });
    const url = `data:text/plain;charset=UTF-8,${encodeURIComponent(result)}`;
    chrome.tabs.create({ url: url });
  }
});