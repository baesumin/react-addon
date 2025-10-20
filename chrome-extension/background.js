// background.js - AI processing service worker
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'PROCESS_AI_QUERY') {
    // AI 쿼리 처리
    handleAIQuery(message.data, sender)
  }
})

async function handleAIQuery(data, sender) {
  const { message: userMessage, portalData, conversationHistory } = data

  console.log('AI 쿼리 처리:', {
    message: userMessage,
    portalData,
    historyLength: conversationHistory?.length
  })

  // TODO: 여기에 실제 AI API 호출 로직을 추가하세요
  // 예: OpenAI API, Claude API, 또는 자체 AI 서버

  // 현재는 샘플 응답 생성
  const aiResponse = await generateAIResponse(userMessage, portalData)

  // Popup에 AI 응답 전송
  chrome.runtime.sendMessage({
    type: 'AI_RESPONSE',
    data: aiResponse
  })
}

async function generateAIResponse(userMessage, portalData) {
  // 샘플 응답 생성 (실제 AI API로 교체 필요)

  // 시뮬레이션: 네트워크 지연
  await new Promise(resolve => setTimeout(resolve, 1000))

  const lowerMessage = userMessage.toLowerCase()

  // 페이지 이동 관련 질문 감지
  if (lowerMessage.includes('대시보드') || lowerMessage.includes('dashboard')) {
    return {
      text: '대시보드로 이동했습니다.',
      action: {
        type: 'navigate',
        path: '/dashboard'
      }
    }
  }

  if (lowerMessage.includes('프로필') || lowerMessage.includes('profile')) {
    return {
      text: '프로필 페이지로 이동했습니다.',
      action: {
        type: 'navigate',
        path: '/profile'
      }
    }
  }

  if (lowerMessage.includes('홈') || lowerMessage.includes('home') || lowerMessage.includes('메인')) {
    return {
      text: '홈 페이지로 이동했습니다.',
      action: {
        type: 'navigate',
        path: '/'
      }
    }
  }

  // 포탈 정보 질문
  if (lowerMessage.includes('현재') || lowerMessage.includes('지금') || lowerMessage.includes('페이지')) {
    const currentPage = portalData?.currentPage?.route || '알 수 없음'
    return {
      text: `현재 위치는 "${currentPage}" 페이지입니다. 어떻게 도와드릴까요?`
    }
  }

  if (lowerMessage.includes('사용자') || lowerMessage.includes('내 정보')) {
    const userName = portalData?.userInfo?.name || '알 수 없음'
    return {
      text: `현재 로그인된 사용자는 "${userName}"입니다. 다른 궁금한 점이 있으신가요?`
    }
  }

  // 도움말
  if (lowerMessage.includes('도움') || lowerMessage.includes('help') || lowerMessage.includes('뭐')) {
    return {
      text: '다음과 같은 것들을 도와드릴 수 있습니다:\n\n• "대시보드로 이동" - 대시보드 페이지로 이동\n• "프로필 보기" - 프로필 페이지로 이동\n• "홈으로" - 홈 페이지로 이동\n• "현재 페이지" - 현재 위치 확인\n\n무엇을 도와드릴까요?'
    }
  }

  // 기본 응답
  return {
    text: `"${userMessage}"에 대한 답변입니다. 이것은 샘플 응답입니다. 실제 AI API를 연결하여 더 나은 응답을 제공할 수 있습니다.`
  }
}

// 실제 AI API 호출 예시 (사용하지 않음 - 참고용)
async function callRealAIAPI(userMessage, portalData, conversationHistory) {
  // OpenAI API 예시
  /*
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer YOUR_API_KEY`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are a helpful AI assistant integrated into a Vue.js portal.
                   Current portal data: ${JSON.stringify(portalData)}
                   You can help users navigate the portal by suggesting page routes.`
        },
        ...conversationHistory.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        {
          role: 'user',
          content: userMessage
        }
      ]
    })
  })

  const data = await response.json()
  return {
    text: data.choices[0].message.content,
    action: extractAction(data.choices[0].message.content)
  }
  */
}
