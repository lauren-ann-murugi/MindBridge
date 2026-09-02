
// //good
// 'use client'

// import { useState, useEffect, useRef } from 'react'
// import { 
//   Search, Loader, UploadCloud, FolderOpen, 
//   FileText, BookOpen, Globe, Download, BookOpenCheck, ChevronLeft, ChevronRight, X
// } from 'lucide-react'
// import MaterialCard from '@/components/library/MaterialCard'
// import LibraryAssistant from '@/components/library/LibraryAssistant'
// import SummarizeModal from '@/components/library/SummarizeModal'
// import QuizModal from '@/components/library/QuizModal'

// const INITIAL_MATERIALS = [
//   { id: 1, title: 'Advanced JavaScript Concepts', type: 'PDF', size: '2.4 MB', pages: '24 pages', uploaded: 'Jan 10', author: 'Prof. Smith', content: 'Detailed insights on closures, prototypes, event loops, and async/await syntax in modern JavaScript execution.' },
//   { id: 2, title: 'Web Development Roadmap 2025', type: 'DOCX', size: '1.2 MB', pages: '15 pages', uploaded: 'Jan 8', author: 'Sarah L.', content: 'Comprehensive checklist covering full-stack pathways, build tools, performance optimization, and deployment patterns.' },
//   { id: 3, title: 'CSS Grid Mastery', type: 'DOC', size: '1.1 MB', pages: '18 pages', uploaded: 'Jan 5', author: 'Code Academy', content: 'Mastering modern layout architectures with CSS Grid, flexbox interplay, and responsive design systems.' },
//   { id: 4, title: 'React Hooks Deep Dive', type: 'PDF', size: '3.1 MB', pages: '32 pages', uploaded: 'Jan 3', author: 'Dan Abramov', content: 'Advanced state management, custom hook optimization, memoization techniques, and rendering lifecycle logic.' },
//   { id: 5, title: 'TypeScript Complete Guide', type: 'DOCX', size: '2.8 MB', pages: '45 pages', uploaded: 'Dec 30', author: 'Basarat Ali', content: 'Static typing safety, generics, utility types, and enterprise structural patterns for scaling frontend applications.' },
//   { id: 6, title: 'Node.js Backend Architecture', type: 'PDF', size: '4.0 MB', pages: '50 pages', uploaded: 'Dec 22', author: 'Ryan Dahl', content: 'Event-driven architecture, microservices scaling, streams, and robust security protocols for backend services.' },
//   { id: 7, title: 'Python for Data Science', type: 'PDF', size: '5.2 MB', pages: '64 pages', uploaded: 'Dec 15', author: 'Wes McKinney', content: 'Pandas, NumPy, data wrangling pipelines, and statistical modeling fundamentals using modern Python.' },
// ]

// const INITIAL_BOOKS = [
//   { 
//     id: 1, 
//     title: 'Eloquent JavaScript', 
//     author: 'Marijn Haverbeke', 
//     rating: 4.8, 
//     cover: '📕', 
//     source: 'Textbook Registry',
//     pages: [
//       "Page 1: Introduction to values, types, operations, and bindings in JavaScript.",
//       "Page 2: Program structure, control flow, loops, and conditional statements.",
//       "Page 3: Functions, scope, arrow functions, and call stack execution models.",
//       "Page 4: Data structures: Arrays and objects, methods, mutability, and destructuring."
//     ],
//     content: 'A modern introduction to programming focusing on JavaScript syntax, data structures, and functional concepts.' 
//   },
//   { 
//     id: 2, 
//     title: "You Don't Know JS", 
//     author: 'Kyle Simpson', 
//     rating: 4.9, 
//     cover: '📗', 
//     source: 'Core Engineering Library',
//     pages: [
//       "Page 1: Scope and closures: Understanding lexical scope and compilation phases.",
//       "Page 2: Hoisting rules, function vs block scope, and closure practical patterns.",
//       "Page 3: `this` keyword resolution: Implicit, explicit, new, and default bindings.",
//       "Page 4: Prototypes, object linkages, and behavior delegation models."
//     ],
//     content: 'Deep dive into core mechanisms of JavaScript including scopes, closures, `this` bindings, and asynchronous execution.' 
//   },
//   { 
//     id: 3, 
//     title: 'Clean Code', 
//     author: 'Robert Martin', 
//     rating: 4.7, 
//     cover: '📙', 
//     source: 'Software Craftsmanship Series',
//     pages: [
//       "Page 1: Meaningful names, intention-revealing naming conventions, and searchability.",
//       "Page 2: Functions: Small, doing one thing, descriptive naming, and argument limits.",
//       "Page 3: Comments: When they help, bad comments, and expressive code principles.",
//       "Page 4: Error handling, exception usage, null returns, and boundary encapsulation."
//     ],
//     content: 'A handbook of agile software craftsmanship focused on writing readable, maintainable, and robust code structures.' 
//   },
//   { 
//     id: 4, 
//     title: 'Design Patterns', 
//     author: 'Gang of Four', 
//     rating: 4.6, 
//     cover: '📔', 
//     source: 'Architecture Guide',
//     pages: [
//       "Page 1: Introduction to creational patterns: Singleton, Factory, and Builder.",
//       "Page 2: Structural patterns: Adapter, Bridge, Composite, and Decorator architectures.",
//       "Page 3: Behavioral patterns: Observer, Strategy, Command, and State behaviors.",
//       "Page 4: Choosing the right pattern and maintaining architectural scalability."
//     ],
//     content: 'Reusable solutions to commonly occurring problems in software design and architecture patterns.' 
//   },
//   { 
//     id: 5, 
//     title: 'Refactoring', 
//     author: 'Martin Fowler', 
//     rating: 4.8, 
//     cover: '📕', 
//     source: 'Code Quality Library',
//     pages: [
//       "Page 1: The philosophy of refactoring, code smells, and technical debt management.",
//       "Page 2: Composing methods, extracting functions, and inline variable simplifications.",
//       "Page 3: Moving features between objects, extracting classes, and hiding delegates.",
//       "Page 4: Organizing data, replacing primitives with domain objects, and encapsulation."
//     ],
//     content: 'Improving the design of existing code through structured transformations and code quality metrics.' 
//   },
//   { 
//     id: 6, 
//     title: 'The Pragmatic Programmer', 
//     author: 'Hunt & Thomas', 
//     rating: 4.7, 
//     cover: '📗', 
//     source: 'Engineering Mastery',
//     pages: [
//       "Page 1: A pragmatic philosophy: Your life, software entropy, and stone souping.",
//       "Page 2: A pragmatic approach: DRY (Don't Repeat Yourself) and orthogonality.",
//       "Page 3: Tracer bullets, prototyping, and domain languages.",
//       "Page 4: Concurrency, robust programming, and assertions vs exceptions."
//     ],
//     content: 'Essential software engineering practices, career progression guidelines, and practical problem-solving methods.' 
//   },
//   { 
//     id: 7, 
//     title: 'Introduction to Algorithms', 
//     author: 'Cormen et al.', 
//     rating: 4.9, 
//     cover: '📘', 
//     source: 'Computer Science Core',
//     pages: [
//       "Page 1: The role of algorithms in computing and asymptotic analysis notation.",
//       "Page 2: Divide-and-conquer recurrences, merge sort, and master theorem analysis.",
//       "Page 3: Heapsort, priority queues, quicksort, and lower bounds for sorting.",
//       "Page 4: Elementary graph algorithms, breadth-first search, and depth-first search."
//     ],
//     content: 'Comprehensive study of computer algorithms, data structures, graph theory, and computational complexity.' 
//   },
//   { 
//     id: 8, 
//     title: 'Building Microservices', 
//     author: 'Sam Newman', 
//     rating: 4.6, 
//     cover: '📓', 
//     source: 'Distributed Systems',
//     pages: [
//       "Page 1: Microservices architecture overview, independent deployability, and modeling.",
//       "Page 2: Integration patterns, API gateways, event-driven communication, and RPC.",
//       "Page 3: Splitting the monolith, breaking data dependencies, and transactional boundaries.",
//       "Page 4: Deployment pipelines, containerization, monitoring, and distributed tracing."
//     ],
//     content: 'Designing fine-grained systems, service discovery, distributed data management, and operational pipelines.' 
//   },
// ]

// const INITIAL_RECOMMENDED = [
//   { id: 1, title: 'Advanced JavaScript Concepts', author: 'Prof. Smith', category: 'Core Frontend', priority: 'High' },
//   { id: 2, title: 'React Hooks Deep Dive', author: 'Dan Abramov', category: 'State Management', priority: 'High' },
//   { id: 3, title: 'Clean Code', author: 'Robert Martin', category: 'Software Craftsmanship', priority: 'Medium' },
//   { id: 4, title: 'TypeScript Complete Guide', author: 'Basarat Ali', category: 'Type Safety', priority: 'Medium' },
//   { id: 5, title: 'Design Patterns', author: 'Gang of Four', category: 'Architecture', priority: 'Low' },
// ]

// const INITIAL_ARCHIVE_ITEMS = [
//   { 
//     id: 1, 
//     title: 'Historical Computing Papers (1970-1980)', 
//     source: 'Archive.org Special Collection', 
//     records: '1,420 items', 
//     format: 'PDF/Digital Scan',
//     pages: [
//       "Page 1: Introduction to early microprocessor architectures and assembly language paradigms.",
//       "Page 2: Memory addressing modes, bus cycles, and hardware synchronization methods.",
//       "Page 3: Early software engineering milestones, structured programming concepts, and debugging strategies.",
//       "Page 4: Conclusion on the evolution of mainframe to distributed microcomputing environments."
//     ]
//   },
//   { 
//     id: 2, 
//     title: 'Early Computer Science Textbooks', 
//     source: 'Open Library Registry', 
//     records: '850 volumes', 
//     format: 'Interactive E-Book',
//     pages: [
//       "Page 1: Fundamentals of discrete mathematics and boolean logic gates in digital circuits.",
//       "Page 2: Algorithmic complexity, Big-O notation, and sorting algorithm efficiency benchmarks.",
//       "Page 3: Graph traversal techniques: Breadth-First Search versus Depth-First Search implementations.",
//       "Page 4: Introduction to formal languages, finite automata, and compiler design theory."
//     ]
//   },
//   { 
//     id: 3, 
//     title: 'MIT OpenCourseWare Archive', 
//     source: 'Global Digital Library', 
//     records: '3,100 lectures', 
//     format: 'Multi-Media / Transcript',
//     pages: [
//       "Page 1: Syllabus overview: Principles of computer system engineering and concurrency control.",
//       "Page 2: Thread synchronization primitives, mutexes, semaphores, and deadlock prevention.",
//       "Page 3: Distributed consensus algorithms, Paxos protocol, and fault-tolerant networks.",
//       "Page 4: Scalability bottlenecks and case studies in high-throughput web server design."
//     ]
//   },
//   { 
//     id: 4, 
//     title: 'IEEE Classical Computing Journals', 
//     source: 'Archive Repository', 
//     records: '5,600 papers', 
//     format: 'PDF Archive',
//     pages: [
//       "Page 1: Abstract: A survey of vector processing and early parallel supercomputing architectures.",
//       "Page 2: Pipeline execution units, hazard mitigation, and speculative instruction branching.",
//       "Page 3: Memory hierarchy caches, hit-ratio analysis, and multi-level coherence protocols.",
//       "Page 4: Future outlook on quantum computing simulation models and cryogenic storage."
//     ]
//   },
//   { 
//     id: 5, 
//     title: 'Stanford Artificial Intelligence Lab Memorandums', 
//     source: 'SAIL Historical Records', 
//     records: '920 memos', 
//     format: 'Scanned Document',
//     pages: [
//       "Page 1: Memorandum No. 42: Heuristic search strategies in early chess-playing automata.",
//       "Page 2: Knowledge representation, semantic networks, and predicate calculus formalisms.",
//       "Page 3: Natural language parsing experiments using context-free grammar rule engines.",
//       "Page 4: Summary of experimental results and directions for heuristic machine learning."
//     ]
//   },
// ]

// export default function SmartLibrary() {
//   const fileInputRef = useRef(null)
//   const [searchQuery, setSearchQuery] = useState('')
//   const [activeTab, setActiveTab] = useState('materials')
//   const [materials, setMaterials] = useState(INITIAL_MATERIALS)
//   const [books, setBooks] = useState(INITIAL_BOOKS)
//   const [recommended, setRecommended] = useState(INITIAL_RECOMMENDED)
//   const [archiveItems, setArchiveItems] = useState(INITIAL_ARCHIVE_ITEMS)

//   const [filteredMaterials, setFilteredMaterials] = useState(INITIAL_MATERIALS)
//   const [filteredBooks, setFilteredBooks] = useState(INITIAL_BOOKS)
//   const [filteredRecommended, setFilteredRecommended] = useState(INITIAL_RECOMMENDED)
//   const [filteredArchive, setFilteredArchive] = useState(INITIAL_ARCHIVE_ITEMS)

//   const [archiveSearchInput, setArchiveSearchInput] = useState('')
//   const [isSearching, setIsSearching] = useState(false)
  
//   // View All states for each tab
//   const [showAllMaterials, setShowAllMaterials] = useState(false)
//   const [showAllBooks, setShowAllBooks] = useState(false)
//   const [showAllRecommended, setShowAllRecommended] = useState(false)
//   const [showAllArchive, setShowAllArchive] = useState(false)
  
//   const [summarizeModal, setSummarizeModal] = useState({ isOpen: false, material: null })
//   const [quizModal, setQuizModal] = useState({ isOpen: false, material: null })

//   // Reader / Viewer Modal State (Supports both textbooks and archive items page-by-page)
//   const [readerModal, setReaderModal] = useState({ isOpen: false, item: null, currentPage: 0 })

//   // AI Tutor state configuration
//   const [chatInput, setChatInput] = useState('')
//   const [chatMessages, setChatMessages] = useState([
//     { sender: 'ai', text: '👋 Habari! I am your AI Smart Library Companion. Upload or select any material and ask me questions about it!' }
//   ])
//   const [isAiLoading, setIsAiLoading] = useState(false)

//   // Dynamic Telemetry Metrics derived from real counts + uploaded files
//   const totalMaterialsCount = materials.length + 121
//   const documentsCount = materials.filter(m => m.type !== 'BOOK').length + 73
//   const textbooksCount = books.length + 18
//   const archiveLinksCount = archiveItems.length + 43

//   useEffect(() => {
//     if (searchQuery.trim() === '') {
//       setFilteredMaterials(materials)
//       setFilteredBooks(books)
//       setFilteredRecommended(recommended)
//       setFilteredArchive(archiveItems)
//       return
//     }

//     setIsSearching(true)
//     const timer = setTimeout(() => {
//       const query = searchQuery.toLowerCase()
      
//       const matchedMaterials = materials.filter(m =>
//         m.title.toLowerCase().includes(query) ||
//         m.author.toLowerCase().includes(query) ||
//         m.type.toLowerCase().includes(query)
//       )
      
//       const matchedBooks = books.filter(b =>
//         b.title.toLowerCase().includes(query) ||
//         b.author.toLowerCase().includes(query)
//       )

//       const matchedRecs = recommended.filter(r =>
//         r.title.toLowerCase().includes(query) ||
//         r.author.toLowerCase().includes(query) ||
//         r.category.toLowerCase().includes(query)
//       )

//       const matchedArchive = archiveItems.filter(a =>
//         a.title.toLowerCase().includes(query) ||
//         a.source.toLowerCase().includes(query)
//       )

//       setFilteredMaterials(matchedMaterials)
//       setFilteredBooks(matchedBooks)
//       setFilteredRecommended(matchedRecs)
//       setFilteredArchive(matchedArchive)
//       setIsSearching(false)
//     }, 300)

//     return () => clearTimeout(timer)
//   }, [searchQuery, materials, books, recommended, archiveItems])

//   const handleSummarize = (material) => setSummarizeModal({ isOpen: true, material })
//   const handleQuiz = (material) => setQuizModal({ isOpen: true, material })

//   const handleTabChange = (tab) => {
//     setActiveTab(tab)
//     setSearchQuery('')
//   }

//   const processUploadedFiles = (files) => {
//     if (!files || files.length === 0) return
//     const currentDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
//     const generatedUploads = Array.from(files).map((file, idx) => {
//       const extension = file.name.split('.').pop()?.toUpperCase() || 'PDF'
//       return {
//         id: Date.now() + idx,
//         title: file.name.substring(0, file.name.lastIndexOf('.')) || file.name,
//         type: extension === 'JSX' || extension === 'JS' || extension === 'TS' ? 'CODE' : extension,
//         size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
//         pages: '12 pages',
//         uploaded: currentDate,
//         author: 'Student (Local)',
//         content: `Uploaded custom asset contents parsed from file: ${file.name}`
//       }
//     })
//     setMaterials(prev => [...generatedUploads, ...prev])
//     setActiveTab('materials')
//   }

//   const handleArchiveQuery = () => {
//     if (!archiveSearchInput.trim()) {
//       setFilteredArchive(archiveItems)
//       return
//     }
//     const q = archiveSearchInput.toLowerCase()
//     const results = archiveItems.filter(item => 
//       item.title.toLowerCase().includes(q) || 
//       item.source.toLowerCase().includes(q) ||
//       item.format.toLowerCase().includes(q)
//     )
//     setFilteredArchive(results)
//   }

//   const handleDownloadArchiveItem = (item) => {
//     const textContent = `Title: ${item.title}\nSource: ${item.source}\nRecords: ${item.records}\n\nContent:\n${item.pages.join('\n\n')}`
//     const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' })
//     const url = URL.createObjectURL(blob)
//     const link = document.createElement('a')
//     link.href = url
//     link.download = `${item.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`
//     document.body.appendChild(link)
//     link.click()
//     document.body.removeChild(link)
//     URL.revokeObjectURL(url)
//   }

//   const handleReadItem = (item) => {
//     setReaderModal({ isOpen: true, item, currentPage: 0 })
//   }

//   const handleSendMessage = (e) => {
//     e?.preventDefault()
//     if (!chatInput.trim() || isAiLoading) return

//     const userText = chatInput.trim()
//     const newMessages = [...chatMessages, { sender: 'user', text: userText }]
//     setChatMessages(newMessages)
//     setChatInput('')
//     setIsAiLoading(true)

//     setTimeout(() => {
//       let aiResponse = "I have analyzed your request based on the available library repository contents. Feel free to explore summaries or test your knowledge using the tools provided!"
//       const lower = userText.toLowerCase()
      
//       if (lower.includes('hello') || lower.includes('habari') || lower.includes('hi')) {
//         aiResponse = "Habari! Ready to dive into some study sessions today?"
//       } else if (lower.includes('javascript') || lower.includes('react')) {
//         aiResponse = "JavaScript and React are core modules in your workspace! Check out 'Advanced JavaScript Concepts' or 'React Hooks Deep Dive' for detailed breakdowns."
//       } else if (lower.includes('upload') || lower.includes('file')) {
//         aiResponse = "You can instantly upload files using the 'Upload My Materials' button at the top right."
//       }

//       setChatMessages([...newMessages, { sender: 'ai', text: aiResponse }])
//       setIsAiLoading(false)
//     }, 600)
//   }

//   // Slice outputs based on "View All" toggles
//   const displayedMaterials = showAllMaterials ? filteredMaterials : filteredMaterials.slice(0, 3)
//   const displayedBooks = showAllBooks ? filteredBooks : filteredBooks.slice(0, 3)
//   const displayedRecommended = showAllRecommended ? filteredRecommended : filteredRecommended.slice(0, 3)
//   const displayedArchive = showAllArchive ? filteredArchive : filteredArchive.slice(0, 3)

//   return (
//     <div className="flex flex-col h-screen w-full bg-[#07070a] text-white overflow-hidden font-sans select-none">
      
//       {/* Top Header Bar */}
//       <header className="h-16 px-8 border-b border-white/[0.06] flex items-center justify-between shrink-0 bg-[#07070a] z-20">
//         <div>
//           <h1 className="font-serif text-3xl font-normal tracking-wide text-white m-0">
//             Smart Library Hub
//           </h1>
//           <p className="text-white/40 text-[11px] m-0">
//             Academic Document Workspace & Contextual Learning Repository
//           </p>
//         </div>

//         {/* Hidden file input for upload functionality */}
//         <input 
//           type="file"
//           ref={fileInputRef}
//           className="hidden"
//           multiple
//           onChange={(e) => processUploadedFiles(e.target.files)}
//         />

//         {/* Compact Upload Button positioned at the top right */}
//         <button 
//           onClick={() => fileInputRef.current?.click()}
//           className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 rounded-xl text-xs font-semibold text-white shadow-md shadow-purple-900/30 flex items-center gap-2 transition-all cursor-pointer"
//         >
//           <UploadCloud size={14} /> Upload My Materials
//         </button>
//       </header>

//       {/* Main Screen Body: Zero page scrolling wrapper with proper spacing below header */}
//       <div className="flex-1 px-6 pt-5 pb-6 flex gap-6 overflow-hidden items-start">
        
//         {/* Left Column: Search, Tabs & Content Area */}
//         <div className="flex-[1.5] flex flex-col gap-4 min-w-0 overflow-hidden">
          
//           {/* Search Input Bar with correct top margin spacing */}
//           <div className="relative shrink-0 mt-7">
//             <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
//             <input
//               value={searchQuery}
//               onChange={e => setSearchQuery(e.target.value)}
//               placeholder="Search materials, textbooks, topics, authors..."
//               className="w-full bg-[#111116] border border-white/[0.08] rounded-xl py-2.5 pl-11 pr-11 text-xs text-white placeholder-white/30 outline-none focus:border-purple-500/50 transition-all shadow-inner"
//             />
//             {isSearching && (
//               <Loader size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 animate-spin" />
//             )}
//           </div>

//           {/* Navigation Tabs */}
//           <div className="flex gap-8 border-b border-white/[0.06] pb-0 shrink-0">
//             {[
//               ['materials', '📄 Materials'], 
//               ['books', '📚 Textbooks'], 
//               ['recommended', '⭐ Recommended'],
//               ['archive', '🗄️ ARCHIVE.ORG']
//             ].map(([tab, label]) => (
//               <button
//                 key={tab}
//                 onClick={() => handleTabChange(tab)}
//                 className={`bg-transparent border-0 text-xs pb-3 cursor-pointer transition-all border-b-2 font-medium ${
//                   activeTab === tab 
//                     ? 'text-white border-purple-500' 
//                     : 'text-white/40 border-transparent hover:text-white/70'
//                 }`}
//               >
//                 {label}
//               </button>
//             ))}
//           </div>

//           {/* Dynamic Content Viewport */}
//           <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-1">
            
//             {/* Materials Tab Content */}
//             {activeTab === 'materials' && (
//               <div className="flex flex-col gap-3">
//                 <div className="flex justify-between items-center">
//                   <h3 className="text-xs uppercase font-semibold text-white/60 tracking-wider m-0">Your Materials</h3>
//                   <button 
//                     onClick={() => setShowAllMaterials(!showAllMaterials)} 
//                     className="text-xs text-purple-400 hover:underline bg-transparent border-0 cursor-pointer font-medium p-0"
//                   >
//                     {showAllMaterials ? 'Show Less' : 'View all'}
//                   </button>
//                 </div>

//                 <div className="flex flex-col gap-2">
//                   {displayedMaterials.length > 0 ? (
//                     displayedMaterials.map(material => (
//                       <MaterialCard 
//                         key={material.id} 
//                         material={material} 
//                         onSummarize={handleSummarize} 
//                         onQuiz={handleQuiz} 
//                       />
//                     ))
//                   ) : (
//                     <div className="p-6 text-center bg-[#111116] rounded-xl border border-white/[0.06]">
//                       <p className="text-white/40 text-xs m-0">No matching workspace assets recorded</p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}

//             {/* Textbooks Tab Content (Enlarged size with Read button included) */}
//             {activeTab === 'books' && (
//               <div className="flex flex-col gap-3">
//                 <div className="flex justify-between items-center">
//                   <h3 className="text-xs uppercase font-semibold text-white/60 tracking-wider m-0">Textbooks Collection</h3>
//                   <button 
//                     onClick={() => setShowAllBooks(!showAllBooks)} 
//                     className="text-xs text-purple-400 hover:underline bg-transparent border-0 cursor-pointer font-medium p-0"
//                   >
//                     {showAllBooks ? 'Show Less' : 'View all'}
//                   </button>
//                 </div>
//                 <div className="grid grid-cols-2 gap-3.5">
//                   {displayedBooks.map(book => (
//                     <div key={book.id} className="bg-[#111116] border border-white/[0.08] hover:border-purple-500/40 rounded-2xl p-4 flex flex-col justify-between gap-3.5 transition-all">
//                       <div className="flex items-start gap-3">
//                         <span className="text-3xl p-2 bg-white/5 rounded-xl border border-white/[0.06]">{book.cover}</span>
//                         <div className="flex flex-col min-w-0 flex-1">
//                           <span className="text-xs font-semibold text-white truncate">{book.title}</span>
//                           <span className="text-[11px] text-white/40 truncate">{book.author}</span>
//                           <span className="text-[11px] text-amber-400 mt-1 font-medium">★ {book.rating}</span>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-1.5 pt-2 border-t border-white/[0.06]">
//                         <button 
//                           onClick={() => handleReadItem(book)}
//                           className="flex-1 py-1.5 bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/30 rounded-lg text-[11px] font-medium text-purple-300 transition-all cursor-pointer flex items-center justify-center gap-1"
//                         >
//                           <BookOpenCheck size={12} /> Read
//                         </button>
//                         <button 
//                           onClick={() => handleSummarize({ title: book.title, author: book.author, content: book.content, type: 'BOOK' })} 
//                           className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[11px] font-medium text-white/80 transition-all cursor-pointer text-center"
//                         >
//                           Summary
//                         </button>
//                         <button 
//                           onClick={() => handleQuiz({ title: book.title, author: book.author, content: book.content, type: 'BOOK' })} 
//                           className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[11px] font-medium text-white/80 transition-all cursor-pointer text-center"
//                         >
//                           Quiz
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Recommended Tab Content */}
//             {activeTab === 'recommended' && (
//               <div className="flex flex-col gap-3">
//                 <div className="flex justify-between items-center">
//                   <div className="px-3 py-2 bg-purple-500/[0.04] rounded-xl border border-purple-500/10 flex-1 mr-3">
//                     <p className="m-0 text-xs text-purple-300 flex items-center gap-2">
//                       <span>✨</span> Core pipeline recommendations synced automatically.
//                     </p>
//                   </div>
//                   <button 
//                     onClick={() => setShowAllRecommended(!showAllRecommended)} 
//                     className="text-xs text-purple-400 hover:underline bg-transparent border-0 cursor-pointer font-medium shrink-0"
//                   >
//                     {showAllRecommended ? 'Show Less' : 'View all'}
//                   </button>
//                 </div>
//                 <div className="flex flex-col gap-2">
//                   {displayedRecommended.map(rec => {
//                     const matchedMat = materials.find(m => m.title === rec.title) || { id: rec.id, title: rec.title, author: rec.author, content: 'Recommended reading asset content.' }
//                     return (
//                       <div key={`rec-${rec.id}`} className="bg-[#111116] border border-white/[0.06] rounded-xl p-3.5 flex items-center justify-between">
//                         <div className="flex items-center gap-3">
//                           <span className="text-lg">💡</span>
//                           <div className="flex flex-col">
//                             <span className="text-xs font-medium text-white">{rec.title}</span>
//                             <span className="text-[11px] text-white/40">{rec.author} • <span className="text-purple-400">{rec.category}</span></span>
//                           </div>
//                         </div>
//                         <button onClick={() => handleSummarize(matchedMat)} className="px-3 py-1 bg-purple-600 hover:bg-purple-500 rounded-lg text-[11px] font-medium text-white transition-all cursor-pointer">
//                           Explore Asset
//                         </button>
//                       </div>
//                     )
//                   })}
//                 </div>
//               </div>
//             )}

//             {/* Archive Tab Content */}
//             {activeTab === 'archive' && (
//               <div className="flex flex-col gap-3">
//                 <div className="flex justify-between items-center">
//                   <h3 className="text-xs uppercase font-semibold text-white/60 tracking-wider m-0">Archive.org Global Repository</h3>
//                   <button 
//                     onClick={() => setShowAllArchive(!showAllArchive)} 
//                     className="text-xs text-purple-400 hover:underline bg-transparent border-0 cursor-pointer font-medium p-0"
//                   >
//                     {showAllArchive ? 'Show Less' : 'View all'}
//                   </button>
//                 </div>
                
//                 <div className="bg-[#111116] border border-white/[0.06] rounded-xl p-4 flex flex-col gap-2.5">
//                   <div className="flex gap-2">
//                     <input 
//                       value={archiveSearchInput}
//                       onChange={(e) => setArchiveSearchInput(e.target.value)}
//                       placeholder="Search archive.org global collections..." 
//                       className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-white/30 outline-none" 
//                     />
//                     <button 
//                       onClick={handleArchiveQuery}
//                       className="px-4 py-2 bg-white text-black font-semibold text-xs rounded-lg hover:bg-white/90 transition-all cursor-pointer flex items-center gap-1.5"
//                     >
//                       <Search size={13} /> Query Archive
//                     </button>
//                   </div>
//                 </div>

//                 <div className="flex flex-col gap-2">
//                   {displayedArchive.length > 0 ? (
//                     displayedArchive.map(arch => (
//                       <div key={`arch-${arch.id}`} className="bg-[#111116] border border-white/[0.06] rounded-xl p-3.5 flex items-center justify-between">
//                         <div className="flex items-center gap-3">
//                           <span className="text-lg">🗄️</span>
//                           <div className="flex flex-col">
//                             <span className="text-xs font-medium text-white">{arch.title}</span>
//                             <span className="text-[11px] text-white/40">{arch.source} • <span className="text-amber-400">{arch.records}</span></span>
//                           </div>
//                         </div>
//                         <div className="flex items-center gap-2">
//                           <button 
//                             onClick={() => handleReadItem(arch)}
//                             className="px-3 py-1.5 bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-300 rounded-lg text-[11px] font-medium transition-all cursor-pointer flex items-center gap-1.5"
//                             title="Read Book Page by Page"
//                           >
//                             <BookOpenCheck size={13} /> Read
//                           </button>
//                           <button 
//                             onClick={() => handleDownloadArchiveItem(arch)}
//                             className="px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-lg text-[11px] font-medium transition-all cursor-pointer flex items-center gap-1.5"
//                             title="Download Book"
//                           >
//                             <Download size={13} /> Download
//                           </button>
//                         </div>
//                       </div>
//                     ))
//                   ) : (
//                     <div className="p-6 text-center bg-[#111116] rounded-xl border border-white/[0.06]">
//                       <p className="text-white/40 text-xs m-0">No matching archive records found</p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}

//             {/* Library Overview Telemetry Panel - Visible across all tabs (updating numbers dynamically upon upload) */}
//             <div className="bg-[#111116] border border-white/[0.06] rounded-2xl p-5 flex flex-col gap-4 mt-2">
//               <h3 className="text-xs font-semibold uppercase tracking-wider text-white/70 m-0">Library Overview</h3>
              
//               <div className="grid grid-cols-4 gap-3">
//                 <div className="bg-black/30 border border-white/[0.04] p-3 rounded-xl flex flex-col gap-1.5">
//                   <div className="flex justify-between items-center text-white/40 text-[10px]">
//                     <span>Total Materials</span>
//                     <FileText size={13} className="text-purple-400" />
//                   </div>
//                   <span className="text-xl font-bold text-white">{totalMaterialsCount}</span>
//                 </div>
//                 <div className="bg-black/30 border border-white/[0.04] p-3 rounded-xl flex flex-col gap-1.5">
//                   <div className="flex justify-between items-center text-white/40 text-[10px]">
//                     <span>Documents</span>
//                     <FolderOpen size={13} className="text-blue-400" />
//                   </div>
//                   <span className="text-xl font-bold text-white">{documentsCount}</span>
//                 </div>
//                 <div className="bg-black/30 border border-white/[0.04] p-3 rounded-xl flex flex-col gap-1.5">
//                   <div className="flex justify-between items-center text-white/40 text-[10px]">
//                     <span>Textbooks</span>
//                     <BookOpen size={13} className="text-emerald-400" />
//                   </div>
//                   <span className="text-xl font-bold text-white">{textbooksCount}</span>
//                 </div>
//                 <div className="bg-black/30 border border-white/[0.04] p-3 rounded-xl flex flex-col gap-1.5">
//                   <div className="flex justify-between items-center text-white/40 text-[10px]">
//                     <span>Archive.org Links</span>
//                     <Globe size={13} className="text-amber-400" />
//                   </div>
//                   <span className="text-xl font-bold text-white">{archiveLinksCount}</span>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>

//         {/* Right Column: AI Tutor Terminal */}
//         <div className="w-[650px] flex flex-col gap-4 shrink-0">
          
//           {/* AI Tutor Terminal Component */}
//           <div className="h-[460px] flex flex-col">
//             <LibraryAssistant 
//               chatInput={chatInput}
//               setChatInput={setChatInput}
//               chatMessages={chatMessages}
//               isAiLoading={isAiLoading}
//               handleSendMessage={handleSendMessage}
//             />
//           </div>

//         </div>

//       </div>

//       {/* Reader Modal (Read Page by Page for Textbooks & Archive Items) */}
//       {readerModal.isOpen && readerModal.item && (
//         <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
//           <div className="bg-[#111116] border border-white/[0.1] w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
//             {/* Modal Header */}
//             <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between bg-black/20">
//               <div className="flex flex-col">
//                 <h3 className="text-sm font-semibold text-white m-0">{readerModal.item.title}</h3>
//                 <span className="text-[11px] text-white/40">{readerModal.item.author || readerModal.item.source}</span>
//               </div>
//               <button 
//                 onClick={() => setReaderModal({ isOpen: false, item: null, currentPage: 0 })}
//                 className="text-white/40 hover:text-white bg-transparent border-0 cursor-pointer p-1"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             {/* Modal Body / Page Content */}
//             <div className="p-8 flex flex-col gap-4 min-h-[260px] justify-between">
//               <div className="flex flex-col gap-2">
//                 <span className="text-xs font-semibold text-purple-400 uppercase tracking-widest">
//                   Page {readerModal.currentPage + 1} of {readerModal.item.pages.length}
//                 </span>
//                 <p className="text-sm text-white/95 leading-relaxed m-0 font-serif">
//                   {readerModal.item.pages[readerModal.currentPage]}
//                 </p>
//               </div>

//               {/* Navigation Controls */}
//               <div className="flex items-center justify-between pt-6 border-t border-white/[0.06]">
//                 <button
//                   disabled={readerModal.currentPage === 0}
//                   onClick={() => setReaderModal(prev => ({ ...prev, currentPage: prev.currentPage - 1 }))}
//                   className="px-4 py-2 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none text-white text-xs rounded-xl font-medium transition-all cursor-pointer flex items-center gap-1.5 border border-white/10"
//                 >
//                   <ChevronLeft size={14} /> Previous Page
//                 </button>
                
//                 <span className="text-xs text-white/40">
//                   {readerModal.currentPage + 1} / {readerModal.item.pages.length}
//                 </span>

//                 <button
//                   disabled={readerModal.currentPage === readerModal.item.pages.length - 1}
//                   onClick={() => setReaderModal(prev => ({ ...prev, currentPage: prev.currentPage + 1 }))}
//                   className="px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-30 disabled:pointer-events-none text-white text-xs rounded-xl font-medium transition-all cursor-pointer flex items-center gap-1.5 shadow-lg shadow-purple-900/30"
//                 >
//                   Next Page <ChevronRight size={14} />
//                 </button>
//               </div>
//             </div>

//           </div>
//         </div>
//       )}

//       {/* Fully Connected Context Modals */}
//       <SummarizeModal 
//         isOpen={summarizeModal.isOpen}
//         onClose={() => setSummarizeModal({ isOpen: false, material: null })}
//         material={summarizeModal.material}
//       />

//       <QuizModal 
//         isOpen={quizModal.isOpen}
//         onClose={() => setQuizModal({ isOpen: false, material: null })}
//         material={quizModal.material}
//       />
//     </div>
//   )
// }





'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Search,
  Loader,
  UploadCloud,
  FolderOpen,
  FileText,
  BookOpen,
  Globe,
  Download,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react'

import MaterialCard from '@/components/library/MaterialCard'
import LibraryAssistant from '@/components/library/LibraryAssistant'
import SummarizeModal from '@/components/library/SummarizeModal'
import QuizModal from '@/components/library/QuizModal'
import HTMLFlipBook from 'react-pageflip'


// ============================================================
// INITIAL MATERIALS
// ============================================================

const INITIAL_MATERIALS = [
  {
    id: 1,
    title: 'Advanced JavaScript Concepts',
    type: 'PDF',
    size: '2.4 MB',
    pages: '24 pages',
    uploaded: 'Jan 10',
    author: 'Prof. Smith',
    content:
      'Detailed insights on closures, prototypes, event loops, and async/await syntax in modern JavaScript execution.'
  },
  {
    id: 2,
    title: 'Web Development Roadmap 2025',
    type: 'DOCX',
    size: '1.2 MB',
    pages: '15 pages',
    uploaded: 'Jan 8',
    author: 'Sarah L.',
    content:
      'Comprehensive checklist covering full-stack pathways, build tools, performance optimization, and deployment patterns.'
  },
  {
    id: 3,
    title: 'CSS Grid Mastery',
    type: 'DOC',
    size: '1.1 MB',
    pages: '18 pages',
    uploaded: 'Jan 5',
    author: 'Code Academy',
    content:
      'Mastering modern layout architectures with CSS Grid, flexbox interplay, and responsive design systems.'
  },
  {
    id: 4,
    title: 'React Hooks Deep Dive',
    type: 'PDF',
    size: '3.1 MB',
    pages: '32 pages',
    uploaded: 'Jan 3',
    author: 'Dan Abramov',
    content:
      'Advanced state management, custom hook optimization, memoization techniques, and rendering lifecycle logic.'
  },
  {
    id: 5,
    title: 'TypeScript Complete Guide',
    type: 'DOCX',
    size: '2.8 MB',
    pages: '45 pages',
    uploaded: 'Dec 30',
    author: 'Basarat Ali',
    content:
      'Static typing safety, generics, utility types, and enterprise structural patterns for scaling frontend applications.'
  },
  {
    id: 6,
    title: 'Node.js Backend Architecture',
    type: 'PDF',
    size: '4.0 MB',
    pages: '50 pages',
    uploaded: 'Dec 22',
    author: 'Ryan Dahl',
    content:
      'Event-driven architecture, microservices scaling, streams, and robust security protocols for backend services.'
  },
  {
    id: 7,
    title: 'Python for Data Science',
    type: 'PDF',
    size: '5.2 MB',
    pages: '64 pages',
    uploaded: 'Dec 15',
    author: 'Wes McKinney',
    content:
      'Pandas, NumPy, data wrangling pipelines, and statistical modeling fundamentals using modern Python.'
  }
]


// ============================================================
// INITIAL BOOKS
// ============================================================

const INITIAL_BOOKS = [
  {
    id: 1,
    title: 'Eloquent JavaScript',
    author: 'Marijn Haverbeke',
    rating: 4.8,
    cover: '📕',
    source: 'Textbook Registry',
    pages: [
      'Page 1: Introduction to values, types, operations, and bindings in JavaScript.',
      'Page 2: Program structure, control flow, loops, and conditional statements.',
      'Page 3: Functions, scope, arrow functions, and call stack execution models.',
      'Page 4: Data structures: Arrays and objects, methods, mutability, and destructuring.'
    ],
    content:
      'A modern introduction to programming focusing on JavaScript syntax, data structures, and functional concepts.'
  },

  {
    id: 2,
    title: "You Don't Know JS",
    author: 'Kyle Simpson',
    rating: 4.9,
    cover: '📗',
    source: 'Core Engineering Library',
    pages: [
      'Page 1: Scope and closures: Understanding lexical scope and compilation phases.',
      'Page 2: Hoisting rules, function vs block scope, and closure practical patterns.',
      'Page 3: `this` keyword resolution: Implicit, explicit, new, and default bindings.',
      'Page 4: Prototypes, object linkages, and behavior delegation models.'
    ],
    content:
      'Deep dive into core mechanisms of JavaScript including scopes, closures, this bindings, and asynchronous execution.'
  },

  {
    id: 3,
    title: 'Clean Code',
    author: 'Robert Martin',
    rating: 4.7,
    cover: '📙',
    source: 'Software Craftsmanship Series',
    pages: [
      'Page 1: Meaningful names, intention-revealing naming conventions, and searchability.',
      'Page 2: Functions: Small, doing one thing, descriptive naming, and argument limits.',
      'Page 3: Comments: When they help, bad comments, and expressive code principles.',
      'Page 4: Error handling, exception usage, null returns, and boundary encapsulation.'
    ],
    content:
      'A handbook of agile software craftsmanship focused on writing readable, maintainable, and robust code structures.'
  },

  {
    id: 4,
    title: 'Design Patterns',
    author: 'Gang of Four',
    rating: 4.6,
    cover: '📔',
    source: 'Architecture Guide',
    pages: [
      'Page 1: Introduction to creational patterns: Singleton, Factory, and Builder.',
      'Page 2: Structural patterns: Adapter, Bridge, Composite, and Decorator architectures.',
      'Page 3: Behavioral patterns: Observer, Strategy, Command, and State behaviors.',
      'Page 4: Choosing the right pattern and maintaining architectural scalability.'
    ],
    content:
      'Reusable solutions to commonly occurring problems in software design and architecture patterns.'
  },

  {
    id: 5,
    title: 'Refactoring',
    author: 'Martin Fowler',
    rating: 4.8,
    cover: '📕',
    source: 'Code Quality Library',
    pages: [
      'Page 1: The philosophy of refactoring, code smells, and technical debt management.',
      'Page 2: Composing methods, extracting functions, and inline variable simplifications.',
      'Page 3: Moving features between objects, extracting classes, and hiding delegates.',
      'Page 4: Organizing data, replacing primitives with domain objects, and encapsulation.'
    ],
    content:
      'Improving the design of existing code through structured transformations and code quality metrics.'
  },

  {
    id: 6,
    title: 'The Pragmatic Programmer',
    author: 'Hunt & Thomas',
    rating: 4.7,
    cover: '📗',
    source: 'Engineering Mastery',
    pages: [
      'Page 1: A pragmatic philosophy: Your life, software entropy, and stone souping.',
      "Page 2: A pragmatic approach: DRY (Don't Repeat Yourself) and orthogonality.",
      'Page 3: Tracer bullets, prototyping, and domain languages.',
      'Page 4: Concurrency, robust programming, and assertions vs exceptions.'
    ],
    content:
      'Essential software engineering practices, career progression guidelines, and practical problem-solving methods.'
  },

  {
    id: 7,
    title: 'Introduction to Algorithms',
    author: 'Cormen et al.',
    rating: 4.9,
    cover: '📘',
    source: 'Computer Science Core',
    pages: [
      'Page 1: The role of algorithms in computing and asymptotic analysis notation.',
      'Page 2: Divide-and-conquer recurrences, merge sort, and master theorem analysis.',
      'Page 3: Heapsort, priority queues, quicksort, and lower bounds for sorting.',
      'Page 4: Elementary graph algorithms, breadth-first search, and depth-first search.'
    ],
    content:
      'Comprehensive study of computer algorithms, data structures, graph theory, and computational complexity.'
  },

  {
    id: 8,
    title: 'Building Microservices',
    author: 'Sam Newman',
    rating: 4.6,
    cover: '📓',
    source: 'Distributed Systems',
    pages: [
      'Page 1: Microservices architecture overview, independent deployability, and modeling.',
      'Page 2: Integration patterns, API gateways, event-driven communication, and RPC.',
      'Page 3: Splitting the monolith, breaking data dependencies, and transactional boundaries.',
      'Page 4: Deployment pipelines, containerization, monitoring, and distributed tracing.'
    ],
    content:
      'Designing fine-grained systems, service discovery, distributed data management, and operational pipelines.'
  }
]


// ============================================================
// RECOMMENDED
// ============================================================

const INITIAL_RECOMMENDED = [
  {
    id: 1,
    title: 'Advanced JavaScript Concepts',
    author: 'Prof. Smith',
    category: 'Core Frontend',
    priority: 'High'
  },
  {
    id: 2,
    title: 'React Hooks Deep Dive',
    author: 'Dan Abramov',
    category: 'State Management',
    priority: 'High'
  },
  {
    id: 3,
    title: 'Clean Code',
    author: 'Robert Martin',
    category: 'Software Craftsmanship',
    priority: 'Medium'
  },
  {
    id: 4,
    title: 'TypeScript Complete Guide',
    author: 'Basarat Ali',
    category: 'Type Safety',
    priority: 'Medium'
  },
  {
    id: 5,
    title: 'Design Patterns',
    author: 'Gang of Four',
    category: 'Architecture',
    priority: 'Low'
  }
]


// ============================================================
// ARCHIVE
// ============================================================

const INITIAL_ARCHIVE_ITEMS = [
  {
    id: 1,
    title: 'Historical Computing Papers (1970-1980)',
    source: 'Archive.org Special Collection',
    records: '1,420 items',
    format: 'PDF/Digital Scan',
    pages: [
      'Page 1: Introduction to early microprocessor architectures and assembly language paradigms.',
      'Page 2: Memory addressing modes, bus cycles, and hardware synchronization methods.',
      'Page 3: Early software engineering milestones, structured programming concepts, and debugging strategies.',
      'Page 4: Conclusion on the evolution of mainframe to distributed microcomputing environments.'
    ]
  },

  {
    id: 2,
    title: 'Early Computer Science Textbooks',
    source: 'Open Library Registry',
    records: '850 volumes',
    format: 'Interactive E-Book',
    pages: [
      'Page 1: Fundamentals of discrete mathematics and boolean logic gates in digital circuits.',
      'Page 2: Algorithmic complexity, Big-O notation, and sorting algorithm efficiency benchmarks.',
      'Page 3: Graph traversal techniques: Breadth-First Search versus Depth-First Search implementations.',
      'Page 4: Introduction to formal languages, finite automata, and compiler design theory.'
    ]
  },

  {
    id: 3,
    title: 'MIT OpenCourseWare Archive',
    source: 'Global Digital Library',
    records: '3,100 lectures',
    format: 'Multi-Media / Transcript',
    pages: [
      'Page 1: Syllabus overview: Principles of computer system engineering and concurrency control.',
      'Page 2: Thread synchronization primitives, mutexes, semaphores, and deadlock prevention.',
      'Page 3: Distributed consensus algorithms, Paxos protocol, and fault-tolerant networks.',
      'Page 4: Scalability bottlenecks and case studies in high-throughput web server design.'
    ]
  },

  {
    id: 4,
    title: 'IEEE Classical Computing Journals',
    source: 'Archive Repository',
    records: '5,600 papers',
    format: 'PDF Archive',
    pages: [
      'Page 1: Abstract: A survey of vector processing and early parallel supercomputing architectures.',
      'Page 2: Pipeline execution units, hazard mitigation, and speculative instruction branching.',
      'Page 3: Memory hierarchy caches, hit-ratio analysis, and multi-level coherence protocols.',
      'Page 4: Future outlook on quantum computing simulation models and cryogenic storage.'
    ]
  },

  {
    id: 5,
    title: 'Stanford Artificial Intelligence Lab Memorandums',
    source: 'SAIL Historical Records',
    records: '920 memos',
    format: 'Scanned Document',
    pages: [
      'Page 1: Memorandum No. 42: Heuristic search strategies in early chess-playing automata.',
      'Page 2: Knowledge representation, semantic networks, and predicate calculus formalisms.',
      'Page 3: Natural language parsing experiments using context-free grammar rule engines.',
      'Page 4: Summary of experimental results and directions for heuristic machine learning.'
    ]
  }
]


// ============================================================
// MAIN COMPONENT
// ============================================================

export default function SmartLibrary() {

  const fileInputRef = useRef(null)
  const flipBookRef = useRef(null)

  // ============================================================
  // AUDIO REFS
  // ============================================================

  const pageTurnSoundRef = useRef(null)
  const coverOpenSoundRef = useRef(null)


  // ============================================================
  // STATES
  // ============================================================

  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('materials')

  const [materials, setMaterials] = useState(INITIAL_MATERIALS)
  const [books, setBooks] = useState(INITIAL_BOOKS)
  const [recommended, setRecommended] = useState(INITIAL_RECOMMENDED)
  const [archiveItems, setArchiveItems] = useState(INITIAL_ARCHIVE_ITEMS)

  const [filteredMaterials, setFilteredMaterials] =
    useState(INITIAL_MATERIALS)

  const [filteredBooks, setFilteredBooks] =
    useState(INITIAL_BOOKS)

  const [filteredRecommended, setFilteredRecommended] =
    useState(INITIAL_RECOMMENDED)

  const [filteredArchive, setFilteredArchive] =
    useState(INITIAL_ARCHIVE_ITEMS)

  const [archiveSearchInput, setArchiveSearchInput] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const [showAllMaterials, setShowAllMaterials] = useState(false)
  const [showAllBooks, setShowAllBooks] = useState(false)
  const [showAllRecommended, setShowAllRecommended] = useState(false)
  const [showAllArchive, setShowAllArchive] = useState(false)

  const [summarizeModal, setSummarizeModal] = useState({
    isOpen: false,
    material: null
  })

  const [quizModal, setQuizModal] = useState({
    isOpen: false,
    material: null
  })

  // ============================================================
  // READER STATE
  // ============================================================

  const [readerModal, setReaderModal] = useState({
    isOpen: false,
    item: null,
    currentPage: 0
  })


  // ============================================================
  // AI TUTOR
  // ============================================================

  const [chatInput, setChatInput] = useState('')

  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'ai',
      text:
        '👋 Habari! I am your AI Smart Library Companion. Upload or select any material and ask me questions about it!'
    }
  ])

  const [isAiLoading, setIsAiLoading] = useState(false)


  // ============================================================
  // TELEMETRY
  // ============================================================

  const totalMaterialsCount = materials.length + 121
  const documentsCount =
    materials.filter(m => m.type !== 'BOOK').length + 73
  const textbooksCount = books.length + 18
  const archiveLinksCount = archiveItems.length + 43


  // ============================================================
  // INITIALIZE AUDIO
  // ============================================================

  useEffect(() => {

    const pageSound = new Audio('/sounds/page-turn.mp3')
    const coverSound = new Audio('/sounds/book-cover.mp3')

    // Preload audio
    pageSound.preload = 'auto'
    coverSound.preload = 'auto'

    // Volume
    pageSound.volume = 0.35
    coverSound.volume = 0.45

    // Store references
    pageTurnSoundRef.current = pageSound
    coverOpenSoundRef.current = coverSound

    return () => {

      pageSound.pause()
      coverSound.pause()

      pageTurnSoundRef.current = null
      coverOpenSoundRef.current = null

    }

  }, [])


  // ============================================================
  // PLAY PAGE FLIP SOUND
  // ============================================================

  const playPageTurnSound = () => {

    const sound = pageTurnSoundRef.current

    if (!sound) return

    try {

      sound.pause()
      sound.currentTime = 0

      const playPromise = sound.play()

      if (playPromise !== undefined) {
        playPromise.catch(() => {})
      }

    } catch (error) {
      console.warn('Page turn sound could not play:', error)
    }
  }


  // ============================================================
  // PLAY COVER SOUND
  // ============================================================

  const playCoverSound = () => {

    const sound = coverOpenSoundRef.current

    if (!sound) return

    try {

      sound.pause()
      sound.currentTime = 0

      const playPromise = sound.play()

      if (playPromise !== undefined) {
        playPromise.catch(() => {})
      }

    } catch (error) {
      console.warn('Cover sound could not play:', error)
    }
  }


  // ============================================================
  // SEARCH
  // ============================================================

  useEffect(() => {

    if (searchQuery.trim() === '') {

      setFilteredMaterials(materials)
      setFilteredBooks(books)
      setFilteredRecommended(recommended)
      setFilteredArchive(archiveItems)

      setIsSearching(false)

      return
    }

    setIsSearching(true)

    const timer = setTimeout(() => {

      const query = searchQuery.toLowerCase()

      const matchedMaterials = materials.filter(m =>
        m.title.toLowerCase().includes(query) ||
        m.author.toLowerCase().includes(query) ||
        m.type.toLowerCase().includes(query)
      )

      const matchedBooks = books.filter(b =>
        b.title.toLowerCase().includes(query) ||
        b.author.toLowerCase().includes(query)
      )

      const matchedRecs = recommended.filter(r =>
        r.title.toLowerCase().includes(query) ||
        r.author.toLowerCase().includes(query) ||
        r.category.toLowerCase().includes(query)
      )

      const matchedArchive = archiveItems.filter(a =>
        a.title.toLowerCase().includes(query) ||
        a.source.toLowerCase().includes(query)
      )

      setFilteredMaterials(matchedMaterials)
      setFilteredBooks(matchedBooks)
      setFilteredRecommended(matchedRecs)
      setFilteredArchive(matchedArchive)

      setIsSearching(false)

    }, 300)

    return () => clearTimeout(timer)

  }, [
    searchQuery,
    materials,
    books,
    recommended,
    archiveItems
  ])


  // ============================================================
  // MODALS
  // ============================================================

  const handleSummarize = material => {
    setSummarizeModal({
      isOpen: true,
      material
    })
  }

  const handleQuiz = material => {
    setQuizModal({
      isOpen: true,
      material
    })
  }


  // ============================================================
  // TAB CHANGE
  // ============================================================

  const handleTabChange = tab => {

    setActiveTab(tab)
    setSearchQuery('')

  }


  // ============================================================
  // FILE UPLOAD
  // ============================================================

  const processUploadedFiles = files => {

    if (!files || files.length === 0) return

    const currentDate = new Date().toLocaleDateString(
      'en-US',
      {
        month: 'short',
        day: 'numeric'
      }
    )

    const generatedUploads = Array.from(files).map(
      (file, idx) => {

        const extension =
          file.name.split('.').pop()?.toUpperCase() || 'PDF'

        return {

          id: Date.now() + idx,

          title:
            file.name.substring(
              0,
              file.name.lastIndexOf('.')
            ) || file.name,

          type:
            extension === 'JSX' ||
            extension === 'JS' ||
            extension === 'TS'
              ? 'CODE'
              : extension,

          size:
            `${(file.size / (1024 * 1024)).toFixed(1)} MB`,

          pages: '12 pages',

          uploaded: currentDate,

          author: 'Student (Local)',

          content:
            `Uploaded custom asset contents parsed from file: ${file.name}`

        }

      }
    )

    setMaterials(prev => [
      ...generatedUploads,
      ...prev
    ])

    setActiveTab('materials')

  }


  // ============================================================
  // ARCHIVE SEARCH
  // ============================================================

  const handleArchiveQuery = () => {

    if (!archiveSearchInput.trim()) {

      setFilteredArchive(archiveItems)

      return
    }

    const q =
      archiveSearchInput.toLowerCase()

    const results =
      archiveItems.filter(item =>
        item.title.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.format.toLowerCase().includes(q)
      )

    setFilteredArchive(results)

  }


  // ============================================================
  // ARCHIVE DOWNLOAD
  // ============================================================

  const handleDownloadArchiveItem = item => {

    const textContent =
      `Title: ${item.title}\n` +
      `Source: ${item.source}\n` +
      `Records: ${item.records}\n\n` +
      `Content:\n${item.pages.join('\n\n')}`

    const blob =
      new Blob(
        [textContent],
        {
          type: 'text/plain;charset=utf-8'
        }
      )

    const url =
      URL.createObjectURL(blob)

    const link =
      document.createElement('a')

    link.href = url

    link.download =
      `${item.title
        .replace(/[^a-z0-9]/gi, '_')
        .toLowerCase()}.txt`

    document.body.appendChild(link)

    link.click()

    document.body.removeChild(link)

    URL.revokeObjectURL(url)

  }


  // ============================================================
  // OPEN READER
  // ============================================================

  const handleReadItem = item => {

    // Reset flipbook reference
    flipBookRef.current = null

    // Stop previous sounds
    pageTurnSoundRef.current?.pause()
    coverOpenSoundRef.current?.pause()

    if (pageTurnSoundRef.current) {
      pageTurnSoundRef.current.currentTime = 0
    }

    if (coverOpenSoundRef.current) {
      coverOpenSoundRef.current.currentTime = 0
    }

    // Open selected book from page 0
    setReaderModal({
      isOpen: true,
      item,
      currentPage: 0
    })

  }


  // ============================================================
  // CLOSE READER
  // ============================================================

  const handleCloseReader = () => {

    // Stop page sound
    if (pageTurnSoundRef.current) {

      pageTurnSoundRef.current.pause()
      pageTurnSoundRef.current.currentTime = 0

    }

    // Stop cover sound
    if (coverOpenSoundRef.current) {

      coverOpenSoundRef.current.pause()
      coverOpenSoundRef.current.currentTime = 0

    }

    // Clear flipbook
    flipBookRef.current = null

    // Close modal
    setReaderModal({
      isOpen: false,
      item: null,
      currentPage: 0
    })

  }


  // ============================================================
  // AI CHAT
  // ============================================================

  const handleSendMessage = e => {

    e?.preventDefault()

    if (!chatInput.trim() || isAiLoading) return

    const userText = chatInput.trim()

    const newMessages = [
      ...chatMessages,
      {
        sender: 'user',
        text: userText
      }
    ]

    setChatMessages(newMessages)

    setChatInput('')

    setIsAiLoading(true)

    setTimeout(() => {

      let aiResponse =
        'I have analyzed your request based on the available library repository contents. Feel free to explore summaries or test your knowledge using the tools provided!'

      const lower =
        userText.toLowerCase()

      if (
        lower.includes('hello') ||
        lower.includes('habari') ||
        lower.includes('hi')
      ) {

        aiResponse =
          'Habari! Ready to dive into some study sessions today?'

      } else if (
        lower.includes('javascript') ||
        lower.includes('react')
      ) {

        aiResponse =
          "JavaScript and React are core modules in your workspace! Check out 'Advanced JavaScript Concepts' or 'React Hooks Deep Dive' for detailed breakdowns."

      } else if (
        lower.includes('upload') ||
        lower.includes('file')
      ) {

        aiResponse =
          "You can instantly upload files using the 'Upload My Materials' button at the top right."

      }

      setChatMessages([
        ...newMessages,
        {
          sender: 'ai',
          text: aiResponse
        }
      ])

      setIsAiLoading(false)

    }, 600)

  }


  // ============================================================
  // DISPLAYED ITEMS
  // ============================================================

  const displayedMaterials =
    showAllMaterials
      ? filteredMaterials
      : filteredMaterials.slice(0, 3)

  const displayedBooks =
    showAllBooks
      ? filteredBooks
      : filteredBooks.slice(0, 3)

  const displayedRecommended =
    showAllRecommended
      ? filteredRecommended
      : filteredRecommended.slice(0, 3)

  const displayedArchive =
    showAllArchive
      ? filteredArchive
      : filteredArchive.slice(0, 3)


  // ============================================================
  // RENDER
  // ============================================================

  return (

    <div className="flex flex-col h-screen w-full bg-[#07070a] text-white overflow-hidden font-sans select-none">


      {/* ======================================================
          HEADER
      ====================================================== */}

      <header className="h-16 px-8 border-b border-white/[0.06] flex items-center justify-between shrink-0 bg-[#07070a] z-20">

        <div>

          <h1 className="font-serif text-3xl font-normal tracking-wide text-white m-0">
            Smart Library Hub
          </h1>

          <p className="text-white/40 text-[11px] m-0">
            Academic Document Workspace & Contextual Learning Repository
          </p>

        </div>


        {/* FILE INPUT */}

        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          multiple
          onChange={e =>
            processUploadedFiles(e.target.files)
          }
        />


        {/* UPLOAD */}

        <button
          onClick={() =>
            fileInputRef.current?.click()
          }
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 rounded-xl text-xs font-semibold text-white shadow-md shadow-purple-900/30 flex items-center gap-2 transition-all cursor-pointer"
        >

          <UploadCloud size={14} />

          Upload My Materials

        </button>

      </header>


      {/* ======================================================
          MAIN BODY
      ====================================================== */}

      <div className="flex-1 px-6 pt-5 pb-6 flex gap-6 overflow-hidden items-start">


        {/* ==================================================
            LEFT COLUMN
        ================================================== */}

        <div className="flex-[1.5] flex flex-col gap-4 min-w-0 overflow-hidden">


          {/* SEARCH */}

          <div className="relative shrink-0 mt-7">

            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"
            />

            <input
              value={searchQuery}
              onChange={e =>
                setSearchQuery(e.target.value)
              }
              placeholder="Search materials, textbooks, topics, authors..."
              className="w-full bg-[#111116] border border-white/[0.08] rounded-xl py-2.5 pl-11 pr-11 text-xs text-white placeholder-white/30 outline-none focus:border-purple-500/50 transition-all shadow-inner"
            />

            {isSearching && (

              <Loader
                size={14}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 animate-spin"
              />

            )}

          </div>


          {/* TABS */}

          <div className="flex gap-8 border-b border-white/[0.06] pb-0 shrink-0">

            {[
              ['materials', '📄 Materials'],
              ['books', '📚 Textbooks'],
              ['recommended', '⭐ Recommended'],
              ['archive', '🗄️ ARCHIVE.ORG']
            ].map(
              ([tab, label]) => (

                <button
                  key={tab}
                  onClick={() =>
                    handleTabChange(tab)
                  }
                  className={`bg-transparent border-0 text-xs pb-3 cursor-pointer transition-all border-b-2 font-medium ${
                    activeTab === tab
                      ? 'text-white border-purple-500'
                      : 'text-white/40 border-transparent hover:text-white/70'
                  }`}
                >

                  {label}

                </button>

              )
            )}

          </div>


          {/* CONTENT */}

          <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-1">


            {/* =================================================
                MATERIALS
            ================================================= */}

            {activeTab === 'materials' && (

              <div className="flex flex-col gap-3">

                <div className="flex justify-between items-center">

                  <h3 className="text-xs uppercase font-semibold text-white/60 tracking-wider m-0">
                    Your Materials
                  </h3>

                  <button
                    onClick={() =>
                      setShowAllMaterials(
                        !showAllMaterials
                      )
                    }
                    className="text-xs text-purple-400 hover:underline bg-transparent border-0 cursor-pointer font-medium p-0"
                  >
                    {showAllMaterials
                      ? 'Show Less'
                      : 'View all'}
                  </button>

                </div>


                <div className="flex flex-col gap-2">

                  {displayedMaterials.length > 0 ? (

                    displayedMaterials.map(
                      material => (

                        <MaterialCard
                          key={material.id}
                          material={material}
                          onSummarize={
                            handleSummarize
                          }
                          onQuiz={handleQuiz}
                        />

                      )
                    )

                  ) : (

                    <div className="p-6 text-center bg-[#111116] rounded-xl border border-white/[0.06]">

                      <p className="text-white/40 text-xs m-0">
                        No matching workspace assets recorded
                      </p>

                    </div>

                  )}

                </div>

              </div>

            )}


            {/* =================================================
                TEXTBOOKS
            ================================================= */}

            {activeTab === 'books' && (

              <div className="flex flex-col gap-3">

                <div className="flex justify-between items-center">

                  <h3 className="text-xs uppercase font-semibold text-white/60 tracking-wider m-0">
                    Textbooks Collection
                  </h3>

                  <button
                    onClick={() =>
                      setShowAllBooks(
                        !showAllBooks
                      )
                    }
                    className="text-xs text-purple-400 hover:underline bg-transparent border-0 cursor-pointer font-medium p-0"
                  >
                    {showAllBooks
                      ? 'Show Less'
                      : 'View all'}
                  </button>

                </div>


                <div className="grid grid-cols-2 gap-3.5">

                  {displayedBooks.map(book => (

                    <div
                      key={book.id}
                      className="bg-[#111116] border border-white/[0.08] hover:border-purple-500/40 rounded-2xl p-4 flex flex-col justify-between gap-3.5 transition-all"
                    >

                      <div className="flex items-start gap-3">

                        <span className="text-3xl p-2 bg-white/5 rounded-xl border border-white/[0.06]">
                          {book.cover}
                        </span>

                        <div className="flex flex-col min-w-0 flex-1">

                          <span className="text-xs font-semibold text-white truncate">
                            {book.title}
                          </span>

                          <span className="text-[11px] text-white/40 truncate">
                            {book.author}
                          </span>

                          <span className="text-[11px] text-amber-400 mt-1 font-medium">
                            ★ {book.rating}
                          </span>

                        </div>

                      </div>


                      {/* BOOK ACTIONS */}

                      <div className="flex items-center gap-1.5 pt-2 border-t border-white/[0.06]">

                        <button
                          onClick={() =>
                            handleReadItem(book)
                          }
                          className="flex-1 py-1.5 bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/30 rounded-lg text-[11px] font-medium text-purple-300 transition-all cursor-pointer flex items-center justify-center gap-1"
                        >

                          <BookOpenCheck size={12} />

                          Read

                        </button>


                        <button
                          onClick={() =>
                            handleSummarize({
                              title: book.title,
                              author: book.author,
                              content: book.content,
                              type: 'BOOK'
                            })
                          }
                          className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[11px] font-medium text-white/80 transition-all cursor-pointer text-center"
                        >
                          Summary
                        </button>


                        <button
                          onClick={() =>
                            handleQuiz({
                              title: book.title,
                              author: book.author,
                              content: book.content,
                              type: 'BOOK'
                            })
                          }
                          className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[11px] font-medium text-white/80 transition-all cursor-pointer text-center"
                        >
                          Quiz
                        </button>

                      </div>

                    </div>

                  ))}

                </div>

              </div>

            )}


            {/* =================================================
                RECOMMENDED
            ================================================= */}

            {activeTab === 'recommended' && (

              <div className="flex flex-col gap-3">

                <div className="flex justify-between items-center">

                  <div className="px-3 py-2 bg-purple-500/[0.04] rounded-xl border border-purple-500/10 flex-1 mr-3">

                    <p className="m-0 text-xs text-purple-300 flex items-center gap-2">

                      <span>✨</span>

                      Core pipeline recommendations synced automatically.

                    </p>

                  </div>

                  <button
                    onClick={() =>
                      setShowAllRecommended(
                        !showAllRecommended
                      )
                    }
                    className="text-xs text-purple-400 hover:underline bg-transparent border-0 cursor-pointer font-medium shrink-0"
                  >
                    {showAllRecommended
                      ? 'Show Less'
                      : 'View all'}
                  </button>

                </div>


                <div className="flex flex-col gap-2">

                  {displayedRecommended.map(
                    rec => {

                      const matchedMat =
                        materials.find(
                          m =>
                            m.title ===
                            rec.title
                        ) || {
                          id: rec.id,
                          title: rec.title,
                          author: rec.author,
                          content:
                            'Recommended reading asset content.'
                        }

                      return (

                        <div
                          key={`rec-${rec.id}`}
                          className="bg-[#111116] border border-white/[0.06] rounded-xl p-3.5 flex items-center justify-between"
                        >

                          <div className="flex items-center gap-3">

                            <span className="text-lg">
                              💡
                            </span>

                            <div className="flex flex-col">

                              <span className="text-xs font-medium text-white">
                                {rec.title}
                              </span>

                              <span className="text-[11px] text-white/40">

                                {rec.author}

                                {' • '}

                                <span className="text-purple-400">
                                  {rec.category}
                                </span>

                              </span>

                            </div>

                          </div>


                          <button
                            onClick={() =>
                              handleSummarize(
                                matchedMat
                              )
                            }
                            className="px-3 py-1 bg-purple-600 hover:bg-purple-500 rounded-lg text-[11px] font-medium text-white transition-all cursor-pointer"
                          >
                            Explore Asset
                          </button>

                        </div>

                      )

                    }
                  )}

                </div>

              </div>

            )}


            {/* =================================================
                ARCHIVE
            ================================================= */}

            {activeTab === 'archive' && (

              <div className="flex flex-col gap-3">

                <div className="flex justify-between items-center">

                  <h3 className="text-xs uppercase font-semibold text-white/60 tracking-wider m-0">
                    Archive.org Global Repository
                  </h3>

                  <button
                    onClick={() =>
                      setShowAllArchive(
                        !showAllArchive
                      )
                    }
                    className="text-xs text-purple-400 hover:underline bg-transparent border-0 cursor-pointer font-medium p-0"
                  >
                    {showAllArchive
                      ? 'Show Less'
                      : 'View all'}
                  </button>

                </div>


                {/* ARCHIVE SEARCH */}

                <div className="bg-[#111116] border border-white/[0.06] rounded-xl p-4 flex flex-col gap-2.5">

                  <div className="flex gap-2">

                    <input
                      value={
                        archiveSearchInput
                      }
                      onChange={e =>
                        setArchiveSearchInput(
                          e.target.value
                        )
                      }
                      placeholder="Search archive.org global collections..."
                      className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-white/30 outline-none"
                    />

                    <button
                      onClick={
                        handleArchiveQuery
                      }
                      className="px-4 py-2 bg-white text-black font-semibold text-xs rounded-lg hover:bg-white/90 transition-all cursor-pointer flex items-center gap-1.5"
                    >

                      <Search size={13} />

                      Query Archive

                    </button>

                  </div>

                </div>


                {/* ARCHIVE RESULTS */}

                <div className="flex flex-col gap-2">

                  {displayedArchive.length > 0 ? (

                    displayedArchive.map(
                      arch => (

                        <div
                          key={`arch-${arch.id}`}
                          className="bg-[#111116] border border-white/[0.06] rounded-xl p-3.5 flex items-center justify-between"
                        >

                          <div className="flex items-center gap-3">

                            <span className="text-lg">
                              🗄️
                            </span>

                            <div className="flex flex-col">

                              <span className="text-xs font-medium text-white">
                                {arch.title}
                              </span>

                              <span className="text-[11px] text-white/40">

                                {arch.source}

                                {' • '}

                                <span className="text-amber-400">
                                  {arch.records}
                                </span>

                              </span>

                            </div>

                          </div>


                          <div className="flex items-center gap-2">

                            <button
                              onClick={() =>
                                handleReadItem(
                                  arch
                                )
                              }
                              className="px-3 py-1.5 bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-300 rounded-lg text-[11px] font-medium transition-all cursor-pointer flex items-center gap-1.5"
                            >

                              <BookOpenCheck
                                size={13}
                              />

                              Read

                            </button>


                            <button
                              onClick={() =>
                                handleDownloadArchiveItem(
                                  arch
                                )
                              }
                              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-lg text-[11px] font-medium transition-all cursor-pointer flex items-center gap-1.5"
                            >

                              <Download
                                size={13}
                              />

                              Download

                            </button>

                          </div>

                        </div>

                      )
                    )

                  ) : (

                    <div className="p-6 text-center bg-[#111116] rounded-xl border border-white/[0.06]">

                      <p className="text-white/40 text-xs m-0">
                        No matching archive records found
                      </p>

                    </div>

                  )}

                </div>

              </div>

            )}


            {/* =================================================
                LIBRARY OVERVIEW
            ================================================= */}

            <div className="bg-[#111116] border border-white/[0.06] rounded-2xl p-5 flex flex-col gap-4 mt-2">

              <h3 className="text-xs font-semibold uppercase tracking-wider text-white/70 m-0">
                Library Overview
              </h3>


              <div className="grid grid-cols-4 gap-3">


                {/* TOTAL */}

                <div className="bg-black/30 border border-white/[0.04] p-3 rounded-xl flex flex-col gap-1.5">

                  <div className="flex justify-between items-center text-white/40 text-[10px]">

                    <span>
                      Total Materials
                    </span>

                    <FileText
                      size={13}
                      className="text-purple-400"
                    />

                  </div>

                  <span className="text-xl font-bold text-white">
                    {totalMaterialsCount}
                  </span>

                </div>


                {/* DOCUMENTS */}

                <div className="bg-black/30 border border-white/[0.04] p-3 rounded-xl flex flex-col gap-1.5">

                  <div className="flex justify-between items-center text-white/40 text-[10px]">

                    <span>
                      Documents
                    </span>

                    <FolderOpen
                      size={13}
                      className="text-blue-400"
                    />

                  </div>

                  <span className="text-xl font-bold text-white">
                    {documentsCount}
                  </span>

                </div>


                {/* TEXTBOOKS */}

                <div className="bg-black/30 border border-white/[0.04] p-3 rounded-xl flex flex-col gap-1.5">

                  <div className="flex justify-between items-center text-white/40 text-[10px]">

                    <span>
                      Textbooks
                    </span>

                    <BookOpen
                      size={13}
                      className="text-emerald-400"
                    />

                  </div>

                  <span className="text-xl font-bold text-white">
                    {textbooksCount}
                  </span>

                </div>


                {/* ARCHIVE */}

                <div className="bg-black/30 border border-white/[0.04] p-3 rounded-xl flex flex-col gap-1.5">

                  <div className="flex justify-between items-center text-white/40 text-[10px]">

                    <span>
                      Archive.org Links
                    </span>

                    <Globe
                      size={13}
                      className="text-amber-400"
                    />

                  </div>

                  <span className="text-xl font-bold text-white">
                    {archiveLinksCount}
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* ==================================================
            RIGHT COLUMN - AI TUTOR
        ================================================== */}

        <div className="w-[650px] flex flex-col gap-4 shrink-0">

          <div className="h-[460px] flex flex-col">

            <LibraryAssistant
              chatInput={chatInput}
              setChatInput={setChatInput}
              chatMessages={chatMessages}
              isAiLoading={isAiLoading}
              handleSendMessage={
                handleSendMessage
              }
            />

          </div>

        </div>

      </div>


      {/* ======================================================
          READER MODAL
      ====================================================== */}

      {readerModal.isOpen &&
        readerModal.item && (

          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">

            <div className="bg-[#111116] border border-white/[0.1] w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">


              {/* =================================================
                  READER HEADER
              ================================================= */}

              <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between bg-black/20">

                <div className="flex flex-col min-w-0">

                  <h3 className="text-sm font-semibold text-white m-0 truncate">

                    {readerModal.item.title}

                  </h3>

                  <span className="text-[11px] text-white/40 truncate">

                    {readerModal.item.author ||
                      readerModal.item.source}

                  </span>

                </div>


                {/* =================================================
                    CLOSE BOOK BUTTON
                ================================================= */}

                <button
                  onClick={
                    handleCloseReader
                  }
                  className="text-white/40 hover:text-white hover:bg-white/10 bg-transparent border-0 rounded-lg cursor-pointer p-2 transition-all shrink-0"
                  title="Close book"
                  aria-label="Close book"
                >

                  <X size={18} />

                </button>

              </div>


              {/* =================================================
                  FLIPBOOK BODY
              ================================================= */}

              <div className="p-5 sm:p-7 flex flex-col items-center gap-4 min-h-[620px]">

                <div className="w-full flex items-center justify-center overflow-hidden">

                  <HTMLFlipBook

                    ref={flipBookRef}

                    width={390}
                    height={520}

                    size="stretch"

                    minWidth={280}
                    maxWidth={500}

                    minHeight={380}
                    maxHeight={650}

                    drawShadow={true}

                    maxShadowOpacity={0.55}

                    flippingTime={900}

                    usePortrait={true}

                    showCover={true}

                    mobileScrollSupport={true}

                    swipeDistance={30}

                    startPage={0}

                    onFlip={e => {

                      const nextPage =
                        e.data

                      // Update current page
                      setReaderModal(
                        prev => ({
                          ...prev,
                          currentPage:
                            nextPage
                        })
                      )


                      // First flip = cover opening sound
                      if (nextPage === 1) {

                        playCoverSound()

                      } else {

                        // All other flips
                        playPageTurnSound()

                      }

                    }}

                    className="shadow-2xl"
                  >


                    {/* =================================================
                        BOOK PAGES
                    ================================================= */}

                    {readerModal.item.pages.map(
                      (page, index) => (

                        <div
                          key={`${readerModal.item.id || readerModal.item.title}-${index}`}
                          className="bg-[#f7f1e3] text-[#171717] h-full w-full relative overflow-hidden border-l border-black/10"
                        >

                          <div className="h-full w-full p-7 sm:p-8 flex flex-col justify-between">


                            {/* PAGE CONTENT */}

                            <div>

                              <div className="text-[9px] uppercase tracking-[0.2em] text-purple-700 font-bold mb-5">

                                {readerModal.item.title}

                              </div>


                              <div className="font-serif text-[13px] sm:text-sm leading-7 whitespace-pre-wrap">

                                {page}

                              </div>

                            </div>


                            {/* PAGE FOOTER */}

                            <div className="flex justify-between items-center text-[9px] text-black/40 border-t border-black/10 pt-3 mt-5">

                              <span className="truncate max-w-[65%]">

                                {readerModal.item.author ||
                                  readerModal.item.source}

                              </span>

                              <span>

                                {index + 1}

                              </span>

                            </div>

                          </div>

                        </div>

                      )
                    )}

                  </HTMLFlipBook>

                </div>


                {/* =================================================
                    READER CONTROLS
                ================================================= */}

                <div className="w-full flex items-center justify-between gap-3 pt-2">


                  {/* PREVIOUS */}

                  <button

                    disabled={
                      readerModal.currentPage === 0
                    }

                    onClick={() =>
                      flipBookRef.current
                        ?.pageFlip()
                        ?.flipPrev()
                    }

                    className="px-3 sm:px-4 py-2 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none text-white text-[11px] rounded-xl font-medium transition-all cursor-pointer flex items-center gap-1.5 border border-white/10"
                  >

                    <ChevronLeft
                      size={14}
                    />

                    Previous

                  </button>


                  {/* PAGE NUMBER */}

                  <span className="text-[11px] text-white/40 whitespace-nowrap">

                    {readerModal.currentPage + 1}

                    {' / '}

                    {readerModal.item.pages.length}

                  </span>


                  {/* NEXT */}

                  <button

                    disabled={
                      readerModal.currentPage ===
                      readerModal.item.pages.length - 1
                    }

                    onClick={() =>
                      flipBookRef.current
                        ?.pageFlip()
                        ?.flipNext()
                    }

                    className="px-3 sm:px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-30 disabled:pointer-events-none text-white text-[11px] rounded-xl font-medium transition-all cursor-pointer flex items-center gap-1.5 shadow-lg shadow-purple-900/30"
                  >

                    Next

                    <ChevronRight
                      size={14}
                    />

                  </button>

                </div>


                {/* READER HELP */}

                <div className="text-[10px] text-white/25 text-center">

                  Drag the page corner, swipe, or use the buttons to turn pages • Sound enabled

                </div>

              </div>

            </div>

          </div>

        )}


      {/* ======================================================
          SUMMARY MODAL
      ====================================================== */}

      <SummarizeModal

        isOpen={
          summarizeModal.isOpen
        }

        onClose={() =>
          setSummarizeModal({
            isOpen: false,
            material: null
          })
        }

        material={
          summarizeModal.material
        }

      />


      {/* ======================================================
          QUIZ MODAL
      ====================================================== */}

      <QuizModal

        isOpen={
          quizModal.isOpen
        }

        onClose={() =>
          setQuizModal({
            isOpen: false,
            material: null
          })
        }

        material={
          quizModal.material
        }

      />

    </div>
  )
}
