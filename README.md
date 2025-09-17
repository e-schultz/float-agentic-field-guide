# Agentic Development Field Guide

> Battle-tested patterns and practices from Claude Code development sessions - what works, what doesn't, and what to continue doing

## Overview

This interactive field guide documents 12 validated patterns extracted from real Claude Code JSONL logs and development sessions. Each pattern includes signals for when to use it, implementation protocols, real-world examples, and anti-patterns to avoid.

## Features

- **Interactive Pattern Explorer**: Browse 12 battle-tested development patterns
- **Advanced Search & Filtering**: Find patterns by text, category, confidence level, and validation status
- **Detailed Pattern Pages**: Each pattern includes signals, protocols, examples, and industry alignment
- **Responsive Design**: Works on desktop and mobile devices
- **Static Export**: Fully exportable for deployment to any static hosting platform

## Patterns Included

### Tool Orchestration
- **JSONL Line-Based Extraction Pipeline**: Fast, precise JSONL processing with grep → sed → jq
- **Parallel Tool Execution Optimization**: Leverage Claude Opus 4.1's parallel processing capabilities
- **Specialized Agent Orchestration**: Use domain-specific agents for better results

### Workflow Optimization
- **Progressive Todo-Driven Development**: Track complex tasks with status progression
- **Plan Mode for Complex Operations**: Strategic planning before execution
- **Progressive Speed Trap Development**: 30 minutes, <100 lines, working = stop

### Context Management
- **Conversation Archaeology with Context Markers**: Use ctx:: markers for knowledge capture
- **Cross-Project Pattern Discovery**: Identify recurring solutions across projects
- **Conversation as Infrastructure Principle**: Treat conversations as queryable infrastructure

### Debugging Strategies
- **Avoid 'Dual State Nightmare' in Debugging**: When tools become part of the problem
- **Systematic Error Investigation**: Follow framework patterns → investigate approaches → minimal fixes

### Performance Patterns
- **Visual Structure with ASCII Markers**: Use ▒▒ headers and ⏺ bullets for scannable output

## Getting Started

### Development

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the field guide.

### Building for Production

```bash
npm run build
```

This generates a static export in the `out/` directory ready for deployment.

### Deployment

The application is configured for static export and can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting platform

## Data Sources

The patterns in this field guide were extracted from:
- Recent JSONL logs from float-hub project
- Cross-project analysis of po-main, file-upload, pharmacy-online
- Tool usage analytics from 614-message active session
- Agent collaboration patterns across specialized tools

## Technology Stack

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Icon library
- **Static Export**: No server required

## Pattern Validation

Each pattern includes:
- **Confidence Level**: High/Medium based on usage frequency and success rate
- **Validation Status**: Verified against industry best practices
- **Industry Alignment**: How the pattern relates to established software development practices

## Contributing

This field guide is generated from real development sessions. To add new patterns:
1. Document patterns as they emerge in Claude Code sessions
2. Use consistent ctx:: markers for pattern capture
3. Validate patterns against multiple use cases
4. Update the field-guide.json data file

## License

This field guide documents patterns from Claude Code development sessions and is intended for educational and reference purposes.
