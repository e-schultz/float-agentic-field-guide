    const fieldGuideData = {
      "meta": {
        "title": "Progressive Speed Trap",
        "subtitle": "A Developer's Field Guide to Escaping Velocity Illusions",
        "version": "1.0",
        "description": "When LLM-assisted development creates frictionless code generation, the bottleneck shifts from writing to reviewing. This guide provides concrete patterns and strategic circuit breakers to ensure development velocity translates to production delivery."
      },
      "sections": [
        {
          "id": "trap-identification",
          "title": "The Trap",
          "icon": "AlertCircle",
          "color": "red",
          "cards": [
            {
              "id": "core-paradox",
              "title": "The Core Paradox",
              "content": [
                { "type": "heading", "value": "Speed of Development ≠ Speed to Production" },
                { "type": "paragraph", "value": "The Progressive Speed Trap is the illusion of velocity from rapid feature development that creates review bottlenecks and deployment delays." },
                { "type": "blockquote", "value": "A 10-minute feature in a 2000-line PR takes 3 days to deploy. A 10-minute feature in a 50-line PR deploys the same day." },
                { "type": "rule", "value": "" },
                { "type": "heading", "value": "Real-World Impact" },
                { "type": "list", "value": [
                  "1,181 conversation turns → 37 edits to single file",
                  "82% PR size reduction required to restore velocity",
                  "2000-line PRs: 'nobody reviews this'",
                  "50-line PRs: merged in 30 minutes"
                ]}
              ]
            },
            {
              "id": "seductive-cycle",
              "title": "The Seductive Cycle",
              "content": [
                { "type": "paragraph", "value": "Unlike broken code which forces a stop, working code provides no natural circuit breaker:" },
                { "type": "code", "value": "Working Code → 'What about X?' → Add X → Still Working → Repeat" },
                { "type": "heading", "value": "Why It's Dangerous" },
                { "type": "list", "value": [
                  "LLMs make adding 'one more thing' cost seconds",
                  "Each addition feels productive in isolation",
                  "No natural stopping point when code works",
                  "Creates massive, unreviewable pull requests"
                ]},
                { "type": "blockquote", "value": "Broken code is safe—it provides a circuit breaker. Working code is dangerous—it enables infinite expansion." }
              ]
            }
          ]
        },
        {
          "id": "circuit-breakers",
          "title": "Strategic Circuit Breakers",
          "icon": "Shield",
          "color": "yellow",
          "cards": [
            {
              "id": "hard-rules",
              "title": "The Hard Rules",
              "content": [
                { "type": "heading", "value": "Non-Negotiable Limits" },
                { "type": "list", "value": [
                  "**100-Line Rule**: PR exceeds 100 lines → STOP",
                  "**3-File Rule**: Touching a 4th file → STOP",
                  "**1-Hour Rule**: 60 minutes on one PR → STOP",
                  "**'What About' Rule**: 2nd 'what about...' → STOP"
                ]},
                { "type": "rule", "value": "" },
                { "type": "heading", "value": "Team Protocols" },
                { "type": "list", "value": [
                  "**Friday Ship Rule**: No new features after 2 PM",
                  "**Ready for Test Column**: Visible queue of reviewable work",
                  "**Atomic PR Policy**: One logical change per PR"
                ]}
              ]
            },
            {
              "id": "recognition-checklist",
              "title": "Better Judgment Checklist",
              "content": [
                { "type": "heading", "value": "Internal Monologue Red Flags" },
                { "type": "paragraph", "value": "If you hear yourself thinking any of these, stop immediately:" },
                { "type": "list", "value": [
                  "'While I'm here...'",
                  "'It would be easy to also...'",
                  "'This is working great, let's add...'",
                  "'Just one more thing...'",
                  "'Might as well...'",
                  "'Since I'm touching this file anyway...'"
                ]},
                { "type": "blockquote", "value": "These thoughts are the precursors to scope creep. Treat them as stop signals, not invitations." }
              ]
            }
          ]
        },
        {
          "id": "new-mindset",
          "title": "The Inversion",
          "icon": "Brain",
          "color": "purple",
          "cards": [
            {
              "id": "mental-model-shift",
              "title": "The New Mental Model",
              "content": [
                { "type": "heading", "value": "Old vs New" },
                { "type": "code", "value": "Old: Code Working → Keep Building\nNew: Code Working → Stop and Ship" },
                { "type": "rule", "value": "" },
                { "type": "paragraph", "value": "Working code is not the starting gun for the next feature. It's the checkered flag for the current one." },
                { "type": "blockquote", "value": "The new rule: Working code is a reason to STOP, not continue." },
                { "type": "heading", "value": "Why This Works" },
                { "type": "list", "value": [
                  "Small PRs get reviewed immediately",
                  "Less cognitive load for reviewers",
                  "Faster feedback loops",
                  "Continuous integration, not big-bang merges"
                ]}
              ]
            },
            {
              "id": "implementation",
              "title": "TL;DR Implementation",
              "content": [
                { "type": "heading", "value": "Start Tomorrow" },
                { "type": "list", "value": [
                  "1. Set a timer for 60 minutes when starting any PR",
                  "2. Count files touched—stop at 3",
                  "3. Create new tickets for 'what about' ideas"
                ]},
                { "type": "rule", "value": "" },
                { "type": "heading", "value": "Track Success" },
                { "type": "list", "value": [
                  "Measure average PR size (target: <100 lines)",
                  "Track time from commit to merge (target: <4 hours)",
                  "Count PRs merged same-day (target: >80%)"
                ]}
              ]
            }
          ]
        },
        {
          "id": "supporting-patterns",
          "title": "Supporting Methodologies",
          "icon": "Zap",
          "color": "cyan",
          "cards": [
            {
              "id": "passenger-list",
              "title": "Karen's Passenger List Doctrine",
              "content": [
                { "type": "blockquote", "value": "On a red-eye flight, I don't need to know there are 86 passengers—I need to know who's in 3A demanding vegan meals." },
                { "type": "paragraph", "value": "Demand actual content, not meta-analysis. Look at the concrete output (the PR), not the feeling of velocity." },
                { "type": "heading", "value": "Application" },
                { "type": "list", "value": [
                  "Review actual line counts, not 'progress feelings'",
                  "Check test coverage percentages, not 'it works'",
                  "Count review cycles, not development hours",
                  "Measure deployment frequency, not commit frequency"
                ]}
              ]
            },
            {
              "id": "battery-toolbox",
              "title": "Battery-Powered Toolbox",
              "content": [
                { "type": "paragraph", "value": "Personal systems that work without motivation, providing structure to enforce discipline even when momentum feels good." },
                { "type": "heading", "value": "Examples" },
                { "type": "list", "value": [
                  "Weekly theme: 'Stop thrashing → Execute'",
                  "Pre-built under-20-minute task menu",
                  "Morning routine that runs on autopilot",
                  "ADHD Waiting Mode Protocol"
                ]},
                { "type": "blockquote", "value": "These tools provide the discipline to stop when the code is working, to push the 40-line PR instead of adding 'just one more thing.'" }
              ]
            }
          ]
        },
        {
          "id": "real-examples",
          "title": "Case Studies",
          "icon": "Terminal",
          "color": "green",
          "cards": [
            {
              "id": "right-way",
              "title": "The Right Way: MessageNode (40 lines)",
              "content": [
                { "type": "code", "value": "1. Add message type to enum (5 lines)\n2. Create TypeScript interface (5 lines)\n3. Build React component (30 lines)\n\nTotal: 40 lines" },
                { "type": "heading", "value": "Result" },
                { "type": "list", "value": [
                  "Reviewed in 10 minutes",
                  "Merged same day",
                  "In production before EOD",
                  "Zero back-and-forth"
                ]}
              ]
            },
            {
              "id": "wrong-way",
              "title": "The Wrong Way: MessageNode (2000 lines)",
              "content": [
                { "type": "code", "value": "1. Abstract node type system (200 lines)\n2. Message template system (300 lines)\n3. Localization support (200 lines)\n4. Rich text editor (500 lines)\n5. Version control (400 lines)\n\nTotal: 2000 lines" },
                { "type": "heading", "value": "Result" },
                { "type": "list", "value": [
                  "3+ days in review",
                  "Multiple review cycles",
                  "Solving problems no one has",
                  "Eventually scrapped and redone"
                ]}
              ]
            }
          ]
        }
      ]
    };

    function FieldGuide() {
      const [expandedSections, setExpandedSections] = useState({});
      const [expandedCards, setExpandedCards] = useState({});
      
      const toggleSection = (sectionId) => {
        setExpandedSections(prev => ({
          ...prev,
          [sectionId]: !prev[sectionId]
        }));
      };
      
      const toggleCard = (cardId) => {
        setExpandedCards(prev => ({
          ...prev,
          [cardId]: !prev[cardId]
        }));
      };
      
      const getColorClasses = (color) => {
        const colors = {
          cyan: 'border-cyan-500 text-cyan-400',
          purple: 'border-purple-500 text-purple-400',
          green: 'border-green-500 text-green-400',
          yellow: 'border-yellow-500 text-yellow-400',
          orange: 'border-orange-500 text-orange-400',
          red: 'border-red-500 text-red-400'
        };

export default fieldGuideData;
