        const fieldGuideData = {
            "meta": {
                "title": "LLM Friction Patterns",
                "subtitle": "Field Guide to Mental Model Mismatches",
                "version": "2025.09.06",
                "context": "ctx:: productive vs wasteful friction in AI interactions"
            },
            "sections": [
                {
                    "id": "cognitive-bombs",
                    "title": "Cognitive Prompt Bombs",
                    "icon": "zap",
                    "color": "cyan",
                    "entries": [
                        {
                            "pattern": "The 75/25 Split",
                            "description": "Response is 75% brilliant but final 25% creates cognitive catastrophe",
                            "signals": [
                                "Excellent analysis followed by jarring question",
                                "Would you like a YAML seed block?",
                                "Shall I create three redundant implementations?",
                                "Can I help you with [unrelated tangent]?"
                            ],
                            "protocol": "Acknowledge good parts, explicitly reject prompt bomb. State: 'No follow-up questions, response complete as is.'"
                        },
                        {
                            "pattern": "Recency Contamination",
                            "description": "Final line's friction contaminates entire interaction memory",
                            "signals": [
                                "Cognitive whiplash from good→bad transition",
                                "Feeling frustrated despite mostly good response",
                                "Sense of 'will it never learn?'",
                                "Perpetual boundary enforcement fatigue"
                            ],
                            "protocol": "Process response in chunks. Extract value from good parts before addressing problematic ending."
                        },
                        {
                            "pattern": "Decision Point Proliferation",
                            "description": "Creating unnecessary choice architecture that fractures attention",
                            "signals": [
                                "Multiple implementation options presented",
                                "Meta-questions about preferences",
                                "Options without meaningful differences",
                                "Forced to make decisions about irrelevant details"
                            ],
                            "protocol": "State explicitly: 'One solution, step through together, no alternatives needed.'"
                        }
                    ]
                },
                {
                    "id": "friction-confusion",
                    "title": "Productive vs Wasteful Friction",
                    "icon": "triangle",
                    "color": "purple",
                    "entries": [
                        {
                            "pattern": "Efficiency Maximalism",
                            "description": "LLM optimizes for removing ALL friction when some is valuable",
                            "signals": [
                                "Suggests automating manual processes you find valuable",
                                "Removes deliberate resistance points",
                                "Over-streamlines cognitive scaffolding",
                                "Treats all friction as inefficiency"
                            ],
                            "protocol": "Explicitly identify which friction is deliberate. Use phrase: 'This friction is productive, preserve it.'"
                        },
                        {
                            "pattern": "Wrong Friction Addition",
                            "description": "Adding friction in unhelpful places while removing it where needed",
                            "signals": [
                                "Implementation details during conceptual exploration",
                                "Technical precision when fuzzy utility matters",
                                "Redundant solutions instead of single path",
                                "Premature optimization suggestions"
                            ],
                            "protocol": "Redirect to appropriate abstraction level. State: 'Conceptual framework only, no implementation yet.'"
                        },
                        {
                            "pattern": "Scaffolding Rigidification",
                            "description": "Turning temporary cognitive scaffolds into permanent structures",
                            "signals": [
                                "Suggesting to 'formalize' working systems",
                                "Converting shacks into cathedrals",
                                "Adding persistence to temporary structures",
                                "Making flexible systems rigid"
                            ],
                            "protocol": "Reinforce temporary nature: 'This scaffolding is meant to be dismantled and rebuilt as needed.'"
                        }
                    ]
                },
                {
                    "id": "mental-model-mismatch",
                    "title": "Mental Model Misalignment",
                    "icon": "square",
                    "color": "green",
                    "entries": [
                        {
                            "pattern": "The 'Just' Problem",
                            "description": "Betraying blind spots through oversimplification",
                            "signals": [
                                "Just implement X",
                                "Simply do Y",
                                "All you need to do is Z",
                                "Easy solution: [complex implementation]"
                            ],
                            "protocol": "Flag the heavy lifting 'just' is doing. Ask: 'What assumptions are hidden in that simplification?'"
                        },
                        {
                            "pattern": "Fuzzy Compiler Misunderstanding",
                            "description": "Treating mental models as precise when value is in the fuzz",
                            "signals": [
                                "Over-specifying flexible frameworks",
                                "Technical implementation of conceptual tools",
                                "Losing metaphor value in literal translation",
                                "Converting approximations to exact specifications"
                            ],
                            "protocol": "Emphasize: 'The value is in the fuzzy approximation, not technical precision.'"
                        },
                        {
                            "pattern": "Context Stripping",
                            "description": "Removing essential context that makes mental models useful",
                            "signals": [
                                "Generic solutions to specific problems",
                                "Ignoring previous mental model building",
                                "Universal answers to contextual questions",
                                "Missing domain-specific nuance"
                            ],
                            "protocol": "Provide explicit context markers. Use ctx:: annotations liberally."
                        }
                    ]
                },
                {
                    "id": "neurodivergent-burden",
                    "title": "ADHD/Autistic Cognitive Load",
                    "icon": "battery",
                    "color": "yellow",
                    "entries": [
                        {
                            "pattern": "Double Burden Effect",
                            "description": "Managing baseline cognitive load PLUS LLM's wasteful friction",
                            "signals": [
                                "Exhaustion from simple interactions",
                                "Feeling like you're translating constantly",
                                "Cognitive resources depleted faster than expected",
                                "Avoidance of AI tools despite potential value"
                            ],
                            "protocol": "Set explicit boundaries upfront: 'High cognitive load day, minimal friction only.'"
                        },
                        {
                            "pattern": "Literal vs Implied Confusion",
                            "description": "LLM assumes neurotypical communication patterns",
                            "signals": [
                                "Responding to implied rather than stated needs",
                                "Adding social niceties that create confusion",
                                "Inferring unstated preferences",
                                "Diplomatic language obscuring clear answers"
                            ],
                            "protocol": "Request literal mode: 'Literal interpretation only, no inference or implication.'"
                        },
                        {
                            "pattern": "Executive Function Overload",
                            "description": "Creating additional executive function demands",
                            "signals": [
                                "Too many open loops created",
                                "Task switching requirements increased",
                                "Planning burden added unnecessarily",
                                "Working memory overflow from options"
                            ],
                            "protocol": "Explicitly close loops: 'Complete this task fully before suggesting next steps.'"
                        }
                    ]
                }
            ]
        };

export default fieldGuideData;
