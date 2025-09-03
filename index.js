const commentInput = document.getElementById('commentInput');
const commentBtn = document.getElementById('commentBtn');
const commentList = document.querySelector('.commentList');
const sidebarItems = document.querySelectorAll('.sidebar__item');

let activeSidebar = null;

// 1) Enter 키로 댓글 전송(콘솔 출력)

//댓글 등록 함수.
function sendComment() {
    const text = commentInput.value.trim();
    if (!text) return;
    if (text) {
        console.log('댓글 등록:', text);

        // 입력 초기화
        commentInput.value = '';
        commentBtn.classList.remove('active');

        // 스크롤 맨 아래로 자동 이동
        commentList.scrollTop = commentList.scrollHeight;
    }
}
commentBtn.addEventListener('click', sendComment);

commentInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        sendComment();
    }
});

// 2) 버튼 활성화: 입력 내용이 있을 때만 강조
commentInput.addEventListener('input', () => {
    if (commentInput.value.trim()) {
        commentBtn.classList.add('active');
    } else {
        commentBtn.classList.remove('active');
    }
});

// 3) 최근 클릭한 사이드 카드 하이라이트
sidebarItems.forEach(item => {
    item.addEventListener('click', () => {
        if (activeSidebar) activeSidebar.classList.remove('active');// 이전 것만 지우기
        item.classList.add('active'); // 현재 것 선택
        activeSidebar = item; // 현재를 기억
    });
});
if (!activeSidebar) {
    activeSidebar = sidebarItems[0];
    activeSidebar.classList.add('active');
}