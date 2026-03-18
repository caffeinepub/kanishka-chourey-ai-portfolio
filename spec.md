# Kanishka Chourey - AI Portfolio

## Current State
New project with no existing application code.

## Requested Changes (Diff)

### Add
- Full single-page portfolio for Kanishka Chourey, AI Software Developer
- Hero section: name, title, CTA buttons
- About section: B.Tech CSE student with AI focus bio
- Skills section: Python, JavaScript, C, C++, TypeScript, React, Node.js, MongoDB, TensorFlow, etc.
- Projects section: Travel Website, Healthcare Management using IoT, Resume Parser, Cryptocurrency Analysis
- Contact form: name, email, message stored in backend
- AI chatbot: rule-based bot knowledgeable about Kanishka's portfolio; chat history stored in backend
- Floating chatbot widget at bottom-right
- Dark glassmorphism design with cyan/blue accents

### Modify
- Nothing (new project)

### Remove
- Nothing

## Implementation Plan
1. Backend: Motoko actor with
   - storeContact(name, email, message) -> async
   - sendChatMessage(userMessage) -> async Text (rule-based AI response)
   - getChatHistory() -> async [(userMessage, botReply, timestamp)]
2. Frontend: Single-page React app with sections: Hero, About, Skills, Projects, Contact, Chatbot widget
3. Glassmorphism dark theme matching design preview
