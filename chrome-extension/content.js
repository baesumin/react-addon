// content.js
class PortalIntegration {
    constructor() {
        this.vueAppInstance = null;
        this.reactAddonInterface = null;
        this.setupPortalIntegration();
    }

    setupPortalIntegration() {
        // Vue.js 앱 인스턴스 감지
        this.detectVueApp();

        // React 애드온과의 통신 인터페이스 설정
        this.setupCommunication();

        // DOM 변화 감지
        this.observeDOMChanges();
    }

    detectVueApp() {
        const checkVueApp = () => {
            // Vue.js 앱의 루트 엘리먼트 감지
            const vueRoot = document.querySelector('#app');
            if (vueRoot && vueRoot.__vue__) {
                this.vueAppInstance = vueRoot.__vue__;
                console.log('Vue.js 앱 감지됨:', this.vueAppInstance);
                this.injectReactInterface();
                return true;
            }
            return false;
        };

        // Vue 앱이 로드될 때까지 대기
        if (!checkVueApp()) {
            const observer = new MutationObserver(() => {
                if (checkVueApp()) {
                    observer.disconnect();
                }
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        }
    }

    injectReactInterface() {
        // React 애드온 인터페이스를 Vue 포탈에 삽입
        const interfaceContainer = document.createElement('div');
        interfaceContainer.id = 'react-addon-interface';
        interfaceContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            width: 300px;
            height: 400px;
            background: white;
            border: 1px solid #ccc;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: none;
        `;

        document.body.appendChild(interfaceContainer);
        this.reactAddonInterface = interfaceContainer;

        // 토글 버튼 추가
        this.addToggleButton();
    }

    addToggleButton() {
        const toggleBtn = document.createElement('button');
        toggleBtn.innerHTML = '🤖 AI Agent';
        toggleBtn.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10001;
            padding: 10px 15px;
            background: #007bff;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
        `;

        toggleBtn.addEventListener('click', () => {
            this.toggleReactInterface();
        });

        document.body.appendChild(toggleBtn);
    }

    toggleReactInterface() {
        const isVisible = this.reactAddonInterface.style.display !== 'none';
        this.reactAddonInterface.style.display = isVisible ? 'none' : 'block';

        if (!isVisible) {
            // React 컴포넌트 로드 신호 전송
            this.notifyReactAddon('SHOW_INTERFACE');
        }
    }

    setupCommunication() {
        // Chrome extension 메시지 리스너
        chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
            switch (message.type) {
                case 'ADDON_READY':
                    this.handleAddonReady(message);
                    break;
                case 'AI_QUERY':
                    this.handleAIQuery(message.data);
                    break;
                case 'GET_DOM_DATA':
                    this.sendDOMDataToAddon();
                    break;
                case 'NAVIGATE':
                    this.handleNavigation(message.data);
                    break;
            }
        });

        // Vue.js 포탈 이벤트 리스너 (postMessage 방식)
        window.addEventListener('message', (event) => {
            if (event.data.source === 'vue-portal') {
                this.handlePortalMessage(event.data);
            }
        });
    }

    handleAddonReady(message) {
        console.log('React 애드온 준비됨');
        // 초기 포탈 데이터 전송
        this.sendDOMDataToAddon();
    }

    handleNavigation(actionData) {
        console.log('페이지 네비게이션 요청:', actionData);

        if (actionData.type === 'navigate' && actionData.path) {
            // Vue 포탈에 페이지 이동 요청
            this.sendToVuePortal({
                type: 'NAVIGATE_TO',
                data: {
                    path: actionData.path
                }
            });

            // 직접 URL 변경 시도 (fallback)
            if (window.history && window.history.pushState) {
                window.history.pushState({}, '', actionData.path);
                // Vue Router의 변경 감지 트리거
                window.dispatchEvent(new PopStateEvent('popstate'));
            }
        }
    }

    handleAIQuery(queryData) {
        console.log('AI 쿼리 수신:', queryData);

        // Vue.js 포탈에 쿼리 전달
        this.sendToVuePortal({
            type: 'AI_QUERY_RECEIVED',
            data: queryData
        });

        // AI 처리를 위해 background script로 전달
        chrome.runtime.sendMessage({
            type: 'PROCESS_AI_QUERY',
            data: {
                query: queryData.message,
                portalData: this.extractPortalData()
            }
        });
    }

    sendDOMDataToAddon() {
        const portalData = this.extractPortalData();

        // Popup에 포탈 데이터 전송
        chrome.runtime.sendMessage({
            type: 'PORTAL_DATA',
            data: portalData
        });
    }

    extractPortalData() {
        // Vue.js 포탈에서 중요한 데이터 추출
        const data = {
            url: window.location.href,
            title: document.title,
            userInfo: this.extractUserInfo(),
            currentPage: this.getCurrentPageInfo(),
            navigationItems: this.extractNavigationItems()
        };

        return data;
    }

    extractUserInfo() {
        // Vue.js 포탈에서 사용자 정보 추출
        try {
            if (this.vueAppInstance && this.vueAppInstance.$store) {
                return this.vueAppInstance.$store.state.user || {};
            }
        } catch (error) {
            console.warn('사용자 정보 추출 실패:', error);
        }

        return {};
    }

    getCurrentPageInfo() {
        // 현재 페이지 정보 추출
        return {
            route: window.location.pathname,
            params: new URLSearchParams(window.location.search).toString(),
            breadcrumbs: this.extractBreadcrumbs()
        };
    }

    extractNavigationItems() {
        // 포탈의 네비게이션 메뉴 정보 추출
        const navItems = [];
        const menuElements = document.querySelectorAll('.nav-item, .menu-item, [data-nav]');

        menuElements.forEach(el => {
            navItems.push({
                text: el.textContent.trim(),
                href: el.href || el.getAttribute('data-href'),
                active: el.classList.contains('active')
            });
        });

        return navItems;
    }

    extractBreadcrumbs() {
        const breadcrumbs = [];
        const breadcrumbElements = document.querySelectorAll('.breadcrumb li, .breadcrumb-item');

        breadcrumbElements.forEach(el => {
            breadcrumbs.push({
                text: el.textContent.trim(),
                href: el.querySelector('a')?.href
            });
        });

        return breadcrumbs;
    }

    sendToVuePortal(data) {
        // Vue.js 포탈로 메시지 전송
        window.postMessage({
            ...data,
            source: 'react-addon'
        }, '*');
    }

    handlePortalMessage(data) {
        // Vue.js 포탈로부터 받은 메시지 처리
        console.log('포탈 메시지 수신:', data);

        switch (data.type) {
            case 'PORTAL_READY':
                console.log('포탈 준비 완료:', data.data);
                // Extension에 포탈 준비 완료 알림
                chrome.runtime.sendMessage({
                    type: 'PORTAL_READY',
                    data: data.data
                });
                break;
            case 'TEST_MESSAGE':
                console.log('테스트 메시지 수신:', data.data);
                // Extension 팝업에 메시지 전달
                chrome.runtime.sendMessage({
                    type: 'PORTAL_RESPONSE',
                    data: {
                        text: `포탈에서 받은 메시지: ${data.data.message}`,
                        timestamp: data.data.timestamp
                    }
                });
                break;
            default:
                console.log('알 수 없는 포탈 메시지 타입:', data.type);
        }
    }

    notifyReactAddon(eventType, data = null) {
        chrome.runtime.sendMessage({
            type: eventType,
            data: data
        });
    }

    observeDOMChanges() {
        // Vue.js 포탈의 DOM 변화 감지
        const observer = new MutationObserver((mutations) => {
            let shouldNotifyAddon = false;

            mutations.forEach(mutation => {
                if (mutation.type === 'childList' ||
                    mutation.type === 'attributes') {
                    shouldNotifyAddon = true;
                }
            });

            if (shouldNotifyAddon) {
                // 변화된 DOM 데이터를 React 애드온으로 전송
                this.sendDOMDataToAddon();
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class', 'data-*']
        });
    }
}

// Content Script 초기화
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new PortalIntegration();
    });
} else {
    new PortalIntegration();
}
