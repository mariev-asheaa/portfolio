export type Project = {
  id: string
  title: string
  subtitle: string
  category: string
  image: string
  accent: string
  description: string
  problem: string
  role: string
  features: string[]
  technologies: string[]
  links: { label: string; url: string }[]
}

// Edit descriptions, technology tags and URLs for each project here.
// Keep unavailable links as an empty string; the UI hides those buttons.
export const projects: Project[] = [
  {
    id: 'efraho', title: 'Efraho', subtitle: 'A camp that runs together.', category: 'Product · Community', image: '/images/efraho.png', accent: '#9d83ff',
    description: 'A camp management app built for an annual community gathering, supporting more than 200 members and administrators.',
    problem: 'Coordinating attendance, activities, announcements and team participation for a large camp calls for one dependable shared experience.',
    role: 'Flutter Developer, developed application features, Firebase integration, application logic and user experience.',
    features: ['Camp attendance management', 'QR code attendance scanning', 'Team points and activities', 'Announcements and notifications', 'Interactive polls', 'Event information and social links', 'Admin and member functionality'],
    technologies: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore', 'Firebase Cloud Messaging', 'Local notifications', 'QR scanning'],
    links: [{ label: 'GitHub repository', url: '' }, { label: 'Demo', url: '' }],
  },
  {
    id: 'hekaity', title: 'Hykaity · حكايتي', subtitle: 'A story with their name on it.', category: 'Personalized storytelling', image: '/images/hekaity.png', accent: '#d7a7ff',
    description: 'A Flutter app that helps parents create illustrated, personalized stories shaped around their children and their interests.',
    problem: 'Make story time feel personal: parents can create child profiles, choose interests, and read stories illustrated for that child.',
    role: 'Flutter Mobile Developer, focused on mobile UI implementation, application logic, API integration and state management.',
    features: ['Parent sign-up, login and email OTP verification', 'Profiles for multiple children', 'Personalized story generation', 'Illustrated, page-by-page reader with progress', 'Digital stories and printed copy option', 'Personal story library', 'Ready-to-read story templates'],
    technologies: ['Flutter', 'Dart', 'PayPal integration', 'API integration'],
    links: [{ label: 'GitHub repository', url: '' }, { label: 'Demo', url: 'https://drive.google.com/file/d/1IBqR3JAUr_Ds7EBzyfC12Ltz52lZB1dC/view' }],
  },
  {
    id: 'thamara', title: 'Thamara', subtitle: 'A clearer picture of plant health.', category: 'Graduation project · AI mobile app', image: '/images/thamara.png', accent: '#b6d892',
    description: 'An AI-powered mobile application that helps farmers and plant owners identify diseases in citrus and mango plants.',
    problem: 'Plant owners need a practical way to recognize disease symptoms, understand treatment options, and follow recovery over time.',
    role: 'Flutter Developer, responsible for application architecture, business logic, state management, backend and AI model integration, and testing.',
    features: ['AI disease detection from plant images', 'Camera and gallery image selection', 'Treatment recommendations', 'Plant recovery tracking and progress comparison', 'AI chatbot', 'Profiles and detection history', 'OTP authentication and secure token management', 'Weather advice and notifications'],
    technologies: ['Flutter', 'Dart', 'Cubit', 'Dio', 'Clean Architecture', 'Laravel', 'Firebase Cloud Messaging', 'Google & Facebook Auth'],
    links: [{ label: 'GitHub repository', url: 'https://github.com/mariev-asheaa/Thamara' }, { label: 'Demo', url: 'https://drive.google.com/file/d/12ZVF30xdbx27VsiM54uFkPAWtGqRn3lV/view?pli=1' }],
  },
  {
    id: 'fruits', title: 'Fruits E-Commerce', subtitle: 'From fresh picks to checkout.', category: 'E-commerce mobile app', image: '/images/E_commerce app.png', accent: '#aed988',
    description: 'A cross-platform shopping app for browsing fresh produce, exploring categories and managing a shopping experience.',
    problem: 'Give shoppers a straightforward way to discover products, browse categories and complete their shopping journey.',
    role: 'Flutter Developer, worked on application architecture, state management, backend integration and application features.',
    features: ['Product browsing and categories', 'Featured and best-selling products', 'User authentication', 'Backend and API integration', 'Reusable UI components'],
    technologies: ['Flutter', 'Dart', 'Supabase', 'Cubit / BLoC', 'REST APIs', 'Firebase'],
    links: [{ label: 'GitHub repository', url: 'https://github.com/mariev-asheaa/Fruits-E_Commerce-app' }, { label: 'Admin dashboard', url: 'https://github.com/mariev-asheaa/fruits_e_commerce_dashboard' }, { label: 'Demo', url: '' }],
  },
  {
    id: 'chatbot', title: 'AI Chat Bot', subtitle: 'A focused, conversational interface.', category: 'AI-powered mobile app', image: '/images/ai chat bot.png', accent: '#67e6c7',
    description: 'A mobile chatbot app with an interactive conversational experience powered by AI.',
    problem: 'Present an AI conversation in a clear, approachable mobile interface that keeps the exchange easy to follow.',
    role: 'Flutter Mobile Developer, developed the mobile application experience shown in the provided project screenshots.',
    features: ['AI-powered conversational interface'],
    technologies: ['Flutter', 'Dart', 'AI integration', 'Unit testing', 'Widget testing', 'Integration testing'],
    links: [{ label: 'GitHub repository', url: 'https://github.com/mariev-asheaa/ai_chat_bot_app' }, { label: 'Demo', url: '' }],
  },
]
