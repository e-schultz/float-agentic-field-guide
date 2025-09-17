        const fieldGuideData = {
            meta: {
                title: "Collaboration Field Guide",
                subtitle: "Patterns from Rangle/Pharmacy File Upload Implementation",
                version: "1.0",
                context: "Generated from September 11, 2025 session"
            },
            sections: [
                {
                    id: "workflow",
                    title: "Workflow Management",
                    icon: "zap",
                    color: "green",
                    entries: [
                        {
                            pattern: "Checkpoint-Based Execution",
                            description: "Break complex implementations into phases with explicit human verification points between each phase.",
                            signals: [
                                "Complex multi-step implementation ahead",
                                "Risk of runaway execution or context loss",
                                "Need for human verification of architectural decisions"
                            ],
                            protocol: "Insert 🛑 CHECKPOINT markers with: (1) What was completed, (2) What's next, (3) Explicit question requiring human confirmation before proceeding."
                        },
                        {
                            pattern: "Investigation Before Implementation",
                            description: "Always investigate existing patterns in the codebase before writing new code to avoid architectural violations.",
                            signals: [
                                "Uncertainty about where code should live",
                                "First time implementing a feature type",
                                "Multiple possible approaches exist"
                            ],
                            protocol: "Ask: 'Show me an existing example of X' before creating. Check imports, file locations, and patterns used by similar features."
                        },
                        {
                            pattern: "Git Discipline Checkpoints",
                            description: "Commit completed work before moving to next phase to enable clean rollback if needed.",
                            signals: [
                                "Phase complete with working code",
                                "About to make significant changes",
                                "Switching between different concerns"
                            ],
                            protocol: "Run 'git status' before committing, commit with clear message, record SHA in notes, update ByteRover with commit info."
                        }
                    ]
                },
                {
                    id: "boundaries",
                    title: "Boundary Management",
                    icon: "settings",
                    color: "purple",
                    entries: [
                        {
                            pattern: "Strategic Oversight vs Execution",
                            description: "Human provides strategic decisions and verification while AI handles implementation details.",
                            signals: [
                                "Human says 'boundaries, strategic oversight, not execute'",
                                "Complex architectural decisions needed",
                                "Risk of going down wrong path"
                            ],
                            protocol: "Present plan overview with key decision points highlighted. Wait for human strategic input before detailed implementation."
                        },
                        {
                            pattern: "Cognitive Load Recognition",
                            description: "Acknowledge when information presentation causes confusion and adjust communication style.",
                            signals: [
                                "Human expresses uncertainty about status",
                                "'When I read this, I am unsure if...'",
                                "Requests for clarification on ambiguous statements"
                            ],
                            protocol: "Use clear status statements: 'Confirmation: X is correct. No changes needed.' or 'Action needed: Change X to Y.'"
                        },
                        {
                            pattern: "Scope Creep Prevention",
                            description: "Prefer 'not done yet' over speculative architecture that hasn't been requested.",
                            signals: [
                                "Temptation to build comprehensive solution",
                                "Features not in original requirements",
                                "Human says 'rather have not done yet'"
                            ],
                            protocol: "List only what's actually implemented. Mark future work as 'Not done' without elaborating on how it might work."
                        }
                    ]
                },
                {
                    id: "context",
                    title: "Context Management",
                    icon: "brain",
                    color: "yellow",
                    entries: [
                        {
                            pattern: "Session Handoff Documentation",
                            description: "Leave detailed notes for future sessions including exact file locations, decisions made, and next steps.",
                            signals: [
                                "Session ending with work incomplete",
                                "Complex state to preserve",
                                "Future session will continue work"
                            ],
                            protocol: "Create context prime with: Current status, What's complete (with file paths), Critical decisions, Recovery commands, Next implementation steps."
                        },
                        {
                            pattern: "Architecture Decision Recording",
                            description: "Document why certain locations/patterns were chosen to prevent future confusion.",
                            signals: [
                                "Non-obvious decision made",
                                "Multiple valid options existed",
                                "Pattern differs from initial assumption"
                            ],
                            protocol: "Record in ByteRover: The options considered, Investigation that led to decision, Final choice with reasoning, Example code/command that proves it."
                        },
                        {
                            pattern: "Context Marker Usage",
                            description: "Use ctx:: markers with timestamp and project/issue tags for easy context retrieval.",
                            signals: [
                                "Starting new work segment",
                                "Important discovery or decision",
                                "Phase transition"
                            ],
                            protocol: "Format: ctx::YYYY-MM-DD @ HH:MM:SS - [project::name] - [issue::number] - [status::description]"
                        }
                    ]
                },
                {
                    id: "problem",
                    title: "Problem Solving",
                    icon: "checkCircle",
                    color: "green",
                    entries: [
                        {
                            pattern: "Error Pattern Recognition",
                            description: "Learn from errors to ask better questions upfront in future similar situations.",
                            signals: [
                                "TypeScript/build errors encountered",
                                "Import path issues",
                                "Unexpected behavior"
                            ],
                            protocol: "After fixing, ask: 'What questions should we have asked to avoid this?' Document the answer for future reference."
                        },
                        {
                            pattern: "Architecture Gap Detection",
                            description: "When confusion arises about where code belongs, it signals a knowledge gap about architecture.",
                            signals: [
                                "Uncertainty about file placement",
                                "Conflicting patterns observed",
                                "Initial approach fails"
                            ],
                            protocol: "Stop implementation. Create forensic investigation prompt to discover actual patterns. Document findings before proceeding."
                        },
                        {
                            pattern: "Existing Pattern Discovery",
                            description: "Check how similar problems are already solved in the codebase rather than inventing new patterns.",
                            signals: [
                                "About to create new file/pattern",
                                "Import errors suggest wrong location",
                                "First time implementing feature type"
                            ],
                            protocol: "Search for: existing similar files, import patterns for dependencies, count of pattern instances (if only 1, it's probably an exception)."
                        }
                    ]
                },
                {
                    id: "quality",
                    title: "Quality Assurance",
                    icon: "shield",
                    color: "cyan",
                    entries: [
                        {
                            pattern: "TypeScript Validation Gates",
                            description: "Run type checking after each code change before declaring phase complete.",
                            signals: [
                                "New code added",
                                "Imports changed",
                                "Before checkpoint"
                            ],
                            protocol: "Run 'pnpm --filter=[app] typecheck', fix all errors before proceeding, document any type assertions needed."
                        },
                        {
                            pattern: "Requirements Tracking",
                            description: "Regularly check implementation against original requirements to ensure staying on track.",
                            signals: [
                                "Multiple phases complete",
                                "Feeling productive",
                                "About to start new feature"
                            ],
                            protocol: "Review GitHub requirements, mark completed items with ✅, list 'Not done' items explicitly, avoid scope creep."
                        },
                        {
                            pattern: "Human Verification Points",
                            description: "Require explicit human confirmation at critical decision points rather than assuming agreement.",
                            signals: [
                                "Architectural decision made",
                                "About to commit code",
                                "Phase complete"
                            ],
                            protocol: "State: 'HUMAN CHECKPOINT: [specific question]?' Wait for explicit 'continue' or 'proceed' before moving forward."
                        }
                    ]
                },
                {
                    id: "tools",
                    title: "Tool Integration",
                    icon: "alertTriangle",
                    color: "yellow",
                    entries: [
                        {
                            pattern: "ByteRover Knowledge Capture",
                            description: "Store learnings and decisions in ByteRover immediately after discoveries, not just task completion.",
                            signals: [
                                "Pattern discovered",
                                "Error and solution found",
                                "Architecture decision made"
                            ],
                            protocol: "Call byterover-store-knowledge with: what was learned, why it matters, how to apply it in future."
                        },
                        {
                            pattern: "Tool Failure Resilience",
                            description: "When ByteRover or other tools fail, document manually and continue rather than blocking progress.",
                            signals: [
                                "Tool returns error",
                                "ByteRover MCP not available",
                                "Update command fails"
                            ],
                            protocol: "Note tool failure, continue with implementation, document in daily notes, retry tool operation later."
                        },
                        {
                            pattern: "Context Tool Prioritization",
                            description: "Load context before starting work to avoid redundant discovery or conflicting approaches.",
                            signals: [
                                "Resuming after break",
                                "Starting new session",
                                "Uncertainty about previous decisions"
                            ],
                            protocol: "Start with: recent_chats(5), retrieve active ByteRover plans, load context prime document, then proceed."
                        }
                    ]
                },
                {
                    id: "communication",
                    title: "Communication Protocols",
                    icon: "messageSquare",
                    color: "purple",
                    entries: [
                        {
                            pattern: "Status Clarity Protocol",
                            description: "Use unambiguous language when confirming status or indicating needed changes.",
                            signals: [
                                "Human asks for confirmation",
                                "Status update needed",
                                "Checkpoint reached"
                            ],
                            protocol: "Format: '✅ Confirmed: [what is correct]' or '❌ Change needed: [what to change]' or '🔄 Status: [current state]'"
                        },
                        {
                            pattern: "Cognitive State Acknowledgment",
                            description: "Acknowledge human's cognitive state (groggy, focused, overwhelmed) and adjust interaction accordingly.",
                            signals: [
                                "Human mentions being groggy",
                                "Confusion expressed",
                                "Break mentioned"
                            ],
                            protocol: "Acknowledge state, simplify communication, provide clear next action, avoid overwhelming with details."
                        },
                        {
                            pattern: "Time Awareness Integration",
                            description: "Track session times and acknowledge time constraints in planning.",
                            signals: [
                                "Human asks 'what time did we start?'",
                                "Meeting approaching",
                                "Session boundary near"
                            ],
                            protocol: "Note start times in context, acknowledge constraints, plan work to fit available time, suggest natural stopping points."
                        }
                    ]
                }
            ]
        };

export default fieldGuideData;
