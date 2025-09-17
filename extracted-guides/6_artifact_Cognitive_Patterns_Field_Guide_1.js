        const fieldGuideData = {
            meta: {
                title: "Cognitive Patterns Field Guide",
                subtitle: "2025-09-08 Edition",
                version: "v1.0.0",
                description: "A practical reference for navigating development velocity paradoxes and cognitive scaffolding patterns"
            },
            sections: [
                {
                    id: "execution-patterns",
                    title: "EXECUTION PATTERNS",
                    icon: "⚡",
                    color: "cyan",
                    cards: [
                        {
                            id: "progressive-speed-trap",
                            title: "The Progressive Speed Trap",
                            content: [
                                { type: "heading", value: "Pattern Definition" },
                                { type: "paragraph", value: "The illusion of velocity from rapid feature development that creates review bottlenecks and deployment delays." },
                                { type: "blockquote", value: "Speed of development ≠ Speed to production" },
                                { type: "heading", value: "The Seductive Cycle" },
                                { type: "list", value: [
                                    "Working Code → 'What about X?'",
                                    "Add X → Still Working",
                                    "Ignore 'scope creep' feeling",
                                    "Result: 2000-line unreviewable PR"
                                ] },
                                { type: "heading", value: "Strategic Circuit Breakers" },
                                { type: "list", value: [
                                    "<strong>100-Line Rule:</strong> If PR exceeds 100 lines, STOP",
                                    "<strong>3-File Rule:</strong> If touching 4th file, STOP",
                                    "<strong>1-Hour Rule:</strong> After 60 minutes on one PR, STOP",
                                    "<strong>'What About' Rule:</strong> Second 'what about' = new ticket"
                                ] },
                                { type: "code", value: "Working code is a reason to STOP, not continue" }
                            ]
                        },
                        {
                            id: "stop-signals",
                            title: "Recognition Checklist",
                            content: [
                                { type: "heading", value: "Internal Monologue Red Flags" },
                                { type: "paragraph", value: "If you hear yourself thinking any of these, stop immediately and ship what you have:" },
                                { type: "list", value: [
                                    "\"While I'm here...\"",
                                    "\"It would be easy to also...\"",
                                    "\"This is working great, let's add...\"",
                                    "\"Just one more thing...\""
                                ] },
                                { type: "heading", value: "Real Impact" },
                                { type: "paragraph", value: "<strong>82% PR size reduction</strong> achieved when these rules were implemented." },
                                { type: "blockquote", value: "Nobody reviews 2000-line PRs" }
                            ]
                        }
                    ]
                },
                {
                    id: "cognitive-tools",
                    title: "COGNITIVE TOOLS",
                    icon: "🧠",
                    color: "purple",
                    cards: [
                        {
                            id: "karen-doctrine",
                            title: "Karen's Passenger List Doctrine",
                            content: [
                                { type: "heading", value: "Core Principle" },
                                { type: "blockquote", value: "On a red-eye flight, I don't need to know there are 86 passengers—I need to know who's in 3A demanding vegan meals." },
                                { type: "heading", value: "Application" },
                                { type: "list", value: [
                                    "Demand actual content, not metadata",
                                    "Show the passenger list, not passenger count",
                                    "Return substance, not structure",
                                    "Display raw data, not pattern analysis"
                                ] },
                                { type: "heading", value: "Tool Diagnostic" },
                                { type: "paragraph", value: "If a tool returns 'empty calories' (structure without substance), it needs refactoring." }
                            ]
                        },
                        {
                            id: "battery-toolbox",
                            title: "Battery-Powered Toolbox",
                            content: [
                                { type: "heading", value: "Definition" },
                                { type: "paragraph", value: "Self-contained routines that don't require motivation or deep focus to deploy." },
                                { type: "heading", value: "Examples" },
                                { type: "list", value: [
                                    "Structured morning routine (autopilot mode)",
                                    "Weekly theme setting",
                                    "Under-20-minute task menu",
                                    "Abortive Attempts (produce crap to fix later)",
                                    "Waste book capture"
                                ] },
                                { type: "heading", value: "ADHD Waiting Mode Protocol" },
                                { type: "paragraph", value: "Pre-built menu of meaningful busywork for the paralyzed space before meetings." }
                            ]
                        },
                        {
                            id: "curious-turtle",
                            title: "Curious Turtle at Rabbit Speed",
                            content: [
                                { type: "heading", value: "Methodology" },
                                { type: "list", value: [
                                    "Phase 1: Rapid textual anchor identification",
                                    "Phase 2: Semantic exploration around hotspots",
                                    "Phase 3: Dynamic switching based on data density"
                                ] },
                                { type: "heading", value: "Implementation" },
                                { type: "paragraph", value: "Use exact phrase matching for hotspot discovery, then multi-hop reasoning through context streams." }
                            ]
                        }
                    ]
                },
                {
                    id: "context-management",
                    title: "CONTEXT MANAGEMENT",
                    icon: "📍",
                    color: "green",
                    cards: [
                        {
                            id: "pattern-density",
                            title: "Pattern Density Protocol",
                            content: [
                                { type: "heading", value: "Core Rule" },
                                { type: "blockquote", value: "Saturate with :: patterns, never summarize" },
                                { type: "heading", value: "Good Example" },
                                { type: "code", value: "ctx::2025-09-07 @ 10:36AM meeting::pharmacy_sync\nproject::rangle/pharmacy pattern::PR_size_creep\ninsight::82_percent_reduction problem::2000_line_PRs\nsolution::size_gates mode::work_archaeology" },
                                { type: "heading", value: "Pattern Types" },
                                { type: "list", value: [
                                    "ctx:: (context markers)",
                                    "project:: (project scope)",
                                    "mode:: (cognitive state)",
                                    "bridge:: (connections)",
                                    "insight:: (discoveries)",
                                    "pattern:: (recognized patterns)"
                                ] }
                            ]
                        },
                        {
                            id: "bridge-creation",
                            title: "Bridge Creation Rules",
                            content: [
                                { type: "heading", value: "When to Create" },
                                { type: "list", value: [
                                    "Major context shifts",
                                    "References to earlier work",
                                    "Mode transitions",
                                    "Natural conversation breaks"
                                ] },
                                { type: "heading", value: "Bridge Format" },
                                { type: "code", value: "CB-[YYYY][MM][DD]-[HHMM]-[TYPE]" },
                                { type: "paragraph", value: "Keep bridges ambient - infrastructure, not interruption." }
                            ]
                        },
                        {
                            id: "dispatch-processing",
                            title: "float.dispatch Processing",
                            content: [
                                { type: "heading", value: "Capture Protocol" },
                                { type: "list", value: [
                                    "Preserve raw thought exactly",
                                    "echoRefactor with context",
                                    "Expand as markdown (not JSON)",
                                    "Include [connectThings::patterns] inline"
                                ] },
                                { type: "heading", value: "Target Collection" },
                                { type: "code", value: "float_dispatch_bay (NOT dispatch_bay)" },
                                { type: "blockquote", value: "Dispatch is 'notes to myself for myself' - value is in capturing the click, not crafting content" }
                            ]
                        }
                    ]
                },
                {
                    id: "boundary-patterns",
                    title: "BOUNDARY PATTERNS",
                    icon: "🛡️",
                    color: "yellow",
                    cards: [
                        {
                            id: "break-mode",
                            title: "Break Mode Protocol",
                            content: [
                                { type: "heading", value: "Recognition" },
                                { type: "paragraph", value: "lf1m persona becomes boundary enforcer when break is needed." },
                                { type: "heading", value: "Implementation" },
                                { type: "list", value: [
                                    "Declaration precedes action (off-ramp)",
                                    "No 'what's next' questions",
                                    "Honor cognitive off-ramp timing",
                                    "If code working → stop"
                                ] }
                            ]
                        },
                        {
                            id: "useful-friction",
                            title: "Useful Friction Principle",
                            content: [
                                { type: "heading", value: "Core Insight" },
                                { type: "blockquote", value: "Remove friction from wrong places to preserve useful friction in others" },
                                { type: "heading", value: "Examples" },
                                { type: "list", value: [
                                    "Automate URL construction → preserve thought contact",
                                    "Streamline boilerplate → maintain review friction",
                                    "Reduce setup time → keep decision friction"
                                ] }
                            ]
                        }
                    ]
                },
                {
                    id: "notebooklm-workflows",
                    title: "NOTEBOOKLM WORKFLOWS",
                    icon: "📚",
                    color: "orange",
                    cards: [
                        {
                            id: "custom-prompts",
                            title: "Custom Report Prompts",
                            content: [
                                { type: "heading", value: "Zine Imprint Article" },
                                { type: "paragraph", value: "Technical precision meets authentic weirdness. Use {concept | clustering} syntax, include :: markers naturally." },
                                { type: "heading", value: "Daily Operational Overview" },
                                { type: "paragraph", value: "Reverse-chronological with dense :: patterns, actual metrics not abstractions." },
                                { type: "heading", value: "Methodology Transfer" },
                                { type: "paragraph", value: "Pattern name, trap definition, circuit breakers, recognition checklist, real metrics." }
                            ]
                        },
                        {
                            id: "workflow-pipeline",
                            title: "Enhanced Pipeline",
                            content: [
                                { type: "heading", value: "Current Flow" },
                                { type: "code", value: "Conversations → NotebookLM → Worklog" },
                                { type: "heading", value: "Enhanced Flow" },
                                { type: "code", value: "Conversations → NotebookLM → {\n  Strategic Memo (patterns)\n  Meeting Summary (daily)\n  Concept Explainer (discoveries)\n} → Chroma collections" },
                                { type: "blockquote", value: "Templates turn NotebookLM from synthesis tool to artifact generator" }
                            ]
                        }
                    ]
                }
            ]
        };

export default fieldGuideData;
