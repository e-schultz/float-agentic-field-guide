        const fieldGuideData = {
            meta: {
                title: "LLM VELOCITY TRAP",
                subtitle: "Field Guide to Progressive Productivity Paradox",
                version: "CB-20250910-1626",
                context: "rangle/pharmacy → issue #271 → operational excellence"
            },
            sections: [
                {
                    id: "circuit-breakers",
                    title: "▓▓ CIRCUIT BREAKERS",
                    icon: "zap",
                    color: "cyan",
                    entries: [
                        {
                            pattern: "100-Line Rule",
                            description: "PR exceeds 100 lines of change",
                            signals: ["git diff --stat shows 100+", "Review time > 30 min", "Multiple logical changes", "Scope creep visible"],
                            protocol: "STOP. Create new branch for additional work. Ship what exists."
                        },
                        {
                            pattern: "3-File Rule",
                            description: "About to touch the 4th file",
                            signals: ["git status shows 3 modified", "Feel urge to 'just fix' unrelated", "Thinking 'while I'm here'", "PR description getting complex"],
                            protocol: "STOP. Commit current 3 files. New feature = new PR."
                        },
                        {
                            pattern: "Working Code Rule",
                            description: "Code compiles and tests pass",
                            signals: ["pnpm check-types green", "No red in terminal", "Feature demonstrably works", "Could ship as-is"],
                            protocol: "STOP. This is victory, not halfway point. Let it marinate."
                        },
                        {
                            pattern: "What-About Rule",
                            description: "Second 'what about X?' thought",
                            signals: ["'Should also handle...'", "'What about edge case...'", "'Maybe add support for...'", "Feature creep voice"],
                            protocol: "STOP. Document 'what-abouts' in issue. Ship skateboard first."
                        }
                    ]
                },
                {
                    id: "operational-hygiene",
                    title: "▒▒ OPERATIONAL HYGIENE",
                    icon: "battery",
                    color: "purple",
                    entries: [
                        {
                            pattern: "Build Before Break",
                            description: "Always run production build before stepping away",
                            signals: ["About to take break", "PR seems ready", "Tests passing locally", "Feeling accomplished"],
                            protocol: "Run: pnpm build --filter=[app]. Fix any errors. THEN break."
                        },
                        {
                            pattern: "Marinate Pattern",
                            description: "Let code sit during natural breaks",
                            signals: ["Just fixed something", "Build passing", "Want to push immediately", "End of focus session"],
                            protocol: "Stage changes. Step away. Push after break with fresh eyes."
                        },
                        {
                            pattern: "Friday Ship Rule",
                            description: "End of week deployment strategy",
                            signals: ["It's Friday", "After 2pm", "New feature ideas", "Weekend approaching"],
                            protocol: "Ship existing work only. No new features after 2pm. Clean slate Tuesday."
                        }
                    ]
                },
                {
                    id: "hat-watch",
                    title: "▓▓ HAT WATCH PROTOCOL",
                    icon: "triangle",
                    color: "green",
                    entries: [
                        {
                            pattern: "Desktop Daddy Mode",
                            description: "Strategic oversight from above",
                            signals: ["Seeing patterns across PRs", "Noticing velocity traps", "Big picture visible", "Architecture concerns"],
                            protocol: "Stay high-level. Guide don't code. Pattern recognition only."
                        },
                        {
                            pattern: "Cowboy Claude Mode",
                            description: "Tactical execution in console",
                            signals: ["Hands on keyboard", "In the terminal", "Writing actual code", "Deep in implementation"],
                            protocol: "Execute current task only. Ignore strategic concerns. Ship the thing."
                        },
                        {
                            pattern: "Meta Bag Mode",
                            description: "Human verification layer",
                            signals: ["Between AI suggestions", "Build verification needed", "PR review time", "Quality check moment"],
                            protocol: "Trust but verify. Run builds. Check imports. Human in loop."
                        }
                    ]
                },
                {
                    id: "trap-detection",
                    title: "▒▒ TRAP DETECTION",
                    icon: "circle",
                    color: "yellow",
                    entries: [
                        {
                            pattern: "LLM Velocity Illusion",
                            description: "Speed of generation ≠ speed to production",
                            signals: ["500 lines in 30 seconds", "Everything 'just works'", "No friction felt", "PR getting huge"],
                            protocol: "Remember: Reviewability gates production, not generation speed."
                        },
                        {
                            pattern: "One-More-Thing Trap",
                            description: "Continuous addition because nothing breaks",
                            signals: ["'Just add...'", "'Quick enhancement'", "'While it's open'", "Scope expanding"],
                            protocol: "Working code = stop signal, not green light. Ship and iterate."
                        },
                        {
                            pattern: "Perfect Conditions Paralysis",
                            description: "Waiting for ideal moment to ship",
                            signals: ["'After I add...'", "'Once it handles...'", "'Need to cover...'", "Never quite ready"],
                            protocol: "Shacks not cathedrals. Ship skateboard, iterate to car."
                        }
                    ]
                }
            ]
        };

export default fieldGuideData;
