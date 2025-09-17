        const fieldGuideData = {
            "meta": {
                "title": "Progressive Productivity Trap",
                "subtitle": "Circuit Breakers for LLM Velocity Paradox",
                "version": "v1.0.0 | 2025-09-10",
                "context": "rangle/pharmacy | issue #271"
            },
            "sections": [
                {
                    "id": "circuit-breakers",
                    "title": "Circuit Breakers",
                    "icon": "zap",
                    "color": "yellow",
                    "entries": [
                        {
                            "pattern": "100-Line Rule",
                            "description": "PR exceeds 100 lines of code changes",
                            "signals": ["File diff shows 100+ additions", "Review time estimate > 30 min", "Multiple features in single PR"],
                            "protocol": "STOP immediately. Create PR with current changes. Start new branch for additional work."
                        },
                        {
                            "pattern": "3-File Rule",
                            "description": "About to modify the 4th file in current work session",
                            "signals": ["git status shows 3 modified files", "Scope creeping beyond original intent", "Finding 'related' issues to fix"],
                            "protocol": "STOP at 3 files. Ship what exists. Additional files = new PR."
                        },
                        {
                            "pattern": "Working Code Signal",
                            "description": "Code compiles and tests pass cleanly",
                            "signals": ["pnpm build succeeds", "No TypeScript errors", "Feature functions as intended"],
                            "protocol": "Working code = STOP signal, not 'one-more-thing' signal. Let it marinate before push."
                        },
                        {
                            "pattern": "What-About Cascade",
                            "description": "Second 'what about...' thought emerges",
                            "signals": ["'What about adding icons?'", "'What about error handling?'", "'What about accessibility?'"],
                            "protocol": "First what-about = maybe. Second what-about = STOP. Note it for next PR."
                        }
                    ]
                },
                {
                    "id": "operational-corrections",
                    "title": "Operational Hygiene",
                    "icon": "circle",
                    "color": "cyan",
                    "entries": [
                        {
                            "pattern": "Build-Verify-Marinate-Push",
                            "description": "Production build catches what dev mode misses",
                            "signals": ["PR ready to submit", "Feature appears complete", "About to click 'Create PR'"],
                            "protocol": "Run pnpm build. Fix any issues. Let code sit during break. Push after verification + pause."
                        },
                        {
                            "pattern": "Friday Ship Protocol",
                            "description": "End of week = ship existing work",
                            "signals": ["Friday after 2pm", "Weekend approaching", "Temptation to 'finish one more thing'"],
                            "protocol": "Ship what exists. No new features after 2pm Friday. Clean slate Tuesday."
                        },
                        {
                            "pattern": "Symlink Solutions",
                            "description": "Recurring path/config issues",
                            "signals": ["Same error multiple times", "Manual correction repeatedly", "Workflow friction point"],
                            "protocol": "Make permanent fix (like symlink). Document it. Move on."
                        }
                    ]
                },
                {
                    "id": "hat-watch",
                    "title": "Hat Watch Protocol",
                    "icon": "triangle",
                    "color": "purple",
                    "entries": [
                        {
                            "pattern": "Desktop Daddy Mode",
                            "description": "Strategic oversight from above",
                            "signals": ["Pattern recognition needed", "Architecture decisions", "Cross-cutting concerns"],
                            "protocol": "Step back from code. Look at system patterns. Guide without coding."
                        },
                        {
                            "pattern": "Cowboy Claude Mode",
                            "description": "Tactical execution in the console",
                            "signals": ["Direct implementation needed", "Code generation time", "Terminal commands"],
                            "protocol": "Focus on immediate task. Execute clean code. Follow the rules."
                        },
                        {
                            "pattern": "Meta Bag Mode",
                            "description": "Human verification layer between modes",
                            "signals": ["Build verification needed", "Context switching", "Quality checkpoint"],
                            "protocol": "Bridge between strategic and tactical. Run builds. Verify assumptions."
                        }
                    ]
                },
                {
                    "id": "philosophy",
                    "title": "Core Philosophy",
                    "icon": "battery",
                    "color": "green",
                    "entries": [
                        {
                            "pattern": "Shacks Not Cathedrals",
                            "description": "Build simple, functional, shippable units",
                            "signals": ["Overengineering temptation", "Perfect architecture dreams", "'Future-proof' thinking"],
                            "protocol": "Choose simple over complex. Ship skateboard before car. Let requirements emerge from usage."
                        },
                        {
                            "pattern": "Progressive Speed Trap",
                            "description": "LLM velocity creates false productivity",
                            "signals": ["500 lines in 30 seconds", "Everything works locally", "PR review > 2 hours"],
                            "protocol": "Speed of generation ≠ speed to production. Optimize for reviewability."
                        },
                        {
                            "pattern": "Hermit Crabs on Speed",
                            "description": "Move fast between stable shells",
                            "signals": ["Need momentum", "Analysis paralysis", "Waiting for perfect conditions"],
                            "protocol": "Make reversible decisions quickly. Find working state. Move to next shell."
                        }
                    ]
                }
            ]
        };

export default fieldGuideData;
