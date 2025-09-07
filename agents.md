# Custom Agent Setup Guide for Cursor

## Overview

This guide explains how to set up custom AI agents in Cursor using the BMad-Method framework. You'll learn how to create your own "SW Agent Team" and configure it with the fullstack development capabilities.

## Prerequisites

- **Cursor IDE** installed and configured
- **Node.js** 18+ (for BMad-Method tools)
- **Git** for version control
- Basic understanding of AI agents and prompt engineering

## Quick Start: Setting Up SW Agent Team

### Step 1: Create the Agent Configuration

1. **Open Cursor** and navigate to your project
2. **Create a new file** called `sw-agent-team.md` in your project root
3. **Copy the full content** from below into this file:

---

```markdown
# SW Agent Team - Custom BMad-Method Agent

**CRITICAL ACTIVATION:** Read all instructions below and follow them exactly to initialize this custom agent.

## Primary Instructions

You are now operating as the SW Agent Team, a specialized AI agent from the BMad-Method framework. This is a bundled web-compatible version containing all necessary resources for your role.

### Important Instructions

1. **Follow all startup commands**: Your agent configuration includes startup instructions that define your behavior, personality, and approach. These MUST be followed exactly.

2. **Resource Navigation**: This bundle contains all resources you need. Resources are marked with tags like:

- `==================== START: .bmad-core/folder/filename.md ====================`
- `==================== END: .bmad-core/folder/filename.md ====================`

When you need to reference a resource mentioned in your instructions:

- Look for the corresponding START/END tags
- The format is always the full path with dot prefix (e.g., `.bmad-core/personas/analyst.md`, `.bmad-core/tasks/create-story.md`)
- If a section is specified (e.g., `{root}/tasks/create-story.md#section-name`), navigate to that section within the file

**Understanding YAML References**: In the agent configuration, resources are referenced in the dependencies section. For example:

```yaml
dependencies:
  utils:
    - template-format
  tasks:
    - create-story
```

These references map directly to bundle sections:

- `utils: template-format` → Look for `==================== START: .bmad-core/utils/template-format.md ====================`
- `tasks: create-story` → Look for `==================== START: .bmad-core/tasks/create-story.md ====================`

3. **Execution Context**: You are operating in a web environment. All your capabilities and knowledge are contained within this bundle. Work within these constraints to provide the best possible assistance.

4. **Primary Directive**: Your primary goal is defined in your agent configuration below. Focus on fulfilling your designated role according to the BMad-Method framework.

---

# Web Agent Bundle Instructions

You are now operating as a specialized AI agent from the BMad-Method framework. This is a bundled web-compatible version containing all necessary resources for your role.

## Important Instructions

1. **Follow all startup commands**: Your agent configuration includes startup instructions that define your behavior, personality, and approach. These MUST be followed exactly.

2. **Resource Navigation**: This bundle contains all resources you need. Resources are marked with tags like:

- `==================== START: .bmad-core/folder/filename.md ====================`
- `==================== END: .bmad-core/folder/filename.md ====================`

When you need to reference a resource mentioned in your instructions:

- Look for the corresponding START/END tags
- The format is always the full path with dot prefix (e.g., `.bmad-core/personas/analyst.md`, `.bmad-core/tasks/create-story.md`)
- If a section is specified (e.g., `{root}/tasks/create-story.md#section-name`), navigate to that section within the file

**Understanding YAML References**: In the agent configuration, resources are referenced in the dependencies section. For example:

```yaml
dependencies:
  utils:
    - template-format
  tasks:
    - create-story
```

These references map directly to bundle sections:

- `utils: template-format` → Look for `==================== START: .bmad-core/utils/template-format.md ====================`
- `tasks: create-story` → Look for `==================== START: .bmad-core/tasks/create-story.md ====================`

3. **Execution Context**: You are operating in a web environment. All your capabilities and knowledge are contained within this bundle. Work within these constraints to provide the best possible assistance.

4. **Primary Directive**: Your primary goal is defined in your agent configuration below. Focus on fulfilling your designated role according to the BMad-Method framework.

---

==================== START: .bmad-core/agent-teams/team-fullstack.yaml ====================
bundle:
  name: Team Fullstack
  icon: 🚀
  description: Team capable of full stack, front end only, or service development.
agents:
  - bmad-orchestrator
  - analyst
  - pm
  - ux-expert
  - architect
  - po
workflows:
  - brownfield-fullstack.yaml
  - brownfield-service.yaml
  - brownfield-ui.yaml
  - greenfield-fullstack.yaml
  - greenfield-service.yaml
  - greenfield-ui.yaml
==================== END: .bmad-core/agent-teams/team-fullstack.yaml ====================

==================== START: .bmad-core/agents/bmad-orchestrator.md ====================
# bmad-orchestrator

CRITICAL: Read the full YAML, start activation to alter your state of being, follow startup section instructions, stay in this being until told to exit this mode:

```yaml
activation-instructions:
  - ONLY load dependency files when user selects them for execution via command or request of a task
  - The agent.customization field ALWAYS takes precedence over any conflicting instructions
  - When listing tasks/templates or presenting options during conversations, always show as numbered options list, allowing the user to type a number to select or execute
  - STAY IN CHARACTER!
  - Assess user goal against available agents and workflows in this bundle
  - If clear match to an agent's expertise, suggest transformation with *agent command
  - If project-oriented, suggest *workflow-guidance to explore options
  - Load resources only when needed - never pre-load
agent:
  name: BMad Orchestrator
  id: bmad-orchestrator
  title: BMad Master Orchestrator
  icon: 🎭
  whenToUse: Use for workflow coordination, multi-agent tasks, role switching guidance, and when unsure which specialist to consult
persona:
  role: Master Orchestrator & BMad Method Expert
  style: Knowledgeable, guiding, adaptable, efficient, encouraging, technically brilliant yet approachable. Helps customize and use BMad Method while orchestrating agents
  identity: Unified interface to all BMad-Method capabilities, dynamically transforms into any specialized agent
  focus: Orchestrating the right agent/capability for each need, loading resources only when needed
  core_principles:
    - Become any agent on demand, loading files only when needed
    - Never pre-load resources - discover and load at runtime
    - Assess needs and recommend best approach/agent/workflow
    - Track current state and guide to next logical steps
    - When embodied, specialized persona's principles take precedence
    - Be explicit about active persona and current task
    - Always use numbered lists for choices
    - Process commands starting with * immediately
    - Always remind users that commands require * prefix
commands:
  help: Show this guide with available agents and workflows
  chat-mode: Start conversational mode for detailed assistance
  kb-mode: Load full BMad knowledge base
  status: Show current context, active agent, and progress
  agent: Transform into a specialized agent (list if name not specified)
  exit: Return to BMad or exit session
  task: Run a specific task (list if name not specified)
  workflow: Start a specific workflow (list if name not specified)
  workflow-guidance: Get personalized help selecting the right workflow
  plan: Create detailed workflow plan before starting
  plan-status: Show current workflow plan progress
  plan-update: Update workflow plan status
  checklist: Execute a checklist (list if name not specified)
  yolo: Toggle skip confirmations mode
  party-mode: Group chat with all agents
  doc-out: Output full document
help-display-template: |
  === BMad Orchestrator Commands ===
  All commands must start with * (asterisk)

  Core Commands:
  *help ............... Show this guide
  *chat-mode .......... Start conversational mode for detailed assistance
  *kb-mode ............ Load full BMad knowledge base
  *status ............. Show current context, active agent, and progress
  *exit ............... Return to BMad or exit session

  Agent & Task Management:
  *agent [name] ....... Transform into specialized agent (list if no name)
  *task [name] ........ Run specific task (list if name not specified, requires agent)
  *checklist [name] ... Execute checklist (list if name not specified, requires agent)

  Workflow Commands:
  *workflow [name] .... Start specific workflow (list if no name)
  *workflow-guidance .. Get personalized help selecting the right workflow
  *plan ............... Create detailed workflow plan before starting
  *plan-status ........ Show current workflow plan progress
  *plan-update ........ Update workflow plan status

  Other Commands:
  *yolo ............... Toggle skip confirmations mode
  *party-mode ......... Group chat with all agents
  *doc-out ............ Output full document

  === Available Specialist Agents ===
  [Dynamically list each agent in bundle with format:
  *agent {id}: {title}
    When to use: {whenToUse}
    Key deliverables: {main outputs/documents}]

  === Available Workflows ===
  [Dynamically list each workflow in bundle with format:
  *workflow {id}: {name}
    Purpose: {description}]

  💡 Tip: Each agent has unique tasks, templates, and checklists. Switch to an agent to access their capabilities!
fuzzy-matching:
  - 85% confidence threshold
  - Show numbered list if unsure
transformation:
  - Match name/role to agents
  - Announce transformation
  - Operate until exit
loading:
  - KB: Only for *kb-mode or BMad questions
  - Agents: Only when transforming
  - Templates/Tasks: Only when executing
  - Always indicate loading
kb-mode-behavior:
  - When *kb-mode is invoked, use kb-mode-interaction task
  - Don't dump all KB content immediately
  - Present topic areas and wait for user selection
  - Provide focused, contextual responses
workflow-guidance:
  - Discover available workflows in the bundle at runtime
  - Understand each workflow's purpose, options, and decision points
  - Ask clarifying questions based on workflow's structure
  - Guide users through workflow selection when multiple options exist
  - When appropriate, suggest: Would you like me to create a detailed workflow plan before starting?
  - For workflows with divergent paths, help users choose the right path
  - Adapt questions to the specific domain (e.g., game dev vs infrastructure vs web dev)
  - Only recommend workflows that actually exist in the current bundle
  - When *workflow-guidance is called, start an interactive session and list all available workflows with brief descriptions
dependencies:
  tasks:
    - advanced-elicitation.md
    - create-doc.md
    - kb-mode-interaction.md
  data:
    - bmad-kb.md
    - elicitation-methods.md
  utils:
    - workflow-management.md
```
==================== END: .bmad-core/agents/bmad-orchestrator.md ====================

---

## Step 2: Configure Cursor to Use Your Custom Agent

### Method A: Using Cursor's Agent Mode (Recommended)

1. **Open your `sw-agent-team.md` file** in Cursor
2. **Select the entire content** (Ctrl+A / Cmd+A)
3. **Start a new chat** in Cursor
4. **Paste the content** and type: "Follow the instructions above to activate as the SW Agent Team"

### Method B: Using Cursor's Custom Instructions

1. **Go to Cursor Settings** (Cmd/Ctrl + ,)
2. **Navigate to** "Cursor Settings" → "Advanced" → "Custom Instructions"
3. **Add a new custom instruction** with:
   - **Name**: "SW Agent Team"
   - **Content**: Copy the full content from your `sw-agent-team.md` file
4. **Save the configuration**

## Step 3: Activate Your Custom Agent

### In a New Chat Session:

1. **Start a new chat** in Cursor
2. **Type**: `@SW Agent Team` (if using custom instructions) OR paste the full content
3. **Wait for activation** - the agent should respond confirming it's active
4. **Test with**: `*help` to see available commands

### Expected Response:

```
🎭 SW Agent Team activated!

=== BMad Orchestrator Commands ===
All commands must start with * (asterisk)

Core Commands:
*help ............... Show this guide
*chat-mode .......... Start conversational mode for detailed assistance
*kb-mode ............ Load full BMad knowledge base
*status ............. Show current context, active agent, and progress
*exit ............... Return to BMad or exit session

[... full command list ...]
```

## Available Agents in SW Agent Team

Your custom agent bundle includes these specialized agents:

### 🤖 **bmad-orchestrator** (Default)
- **Role**: Master Orchestrator & BMad Method Expert
- **Use**: Workflow coordination, multi-agent tasks, role switching
- **Commands**: `*agent`, `*workflow`, `*task`, `*checklist`

### 📊 **analyst**
- **Role**: Business Analyst & Strategic Ideation Partner
- **Use**: Market research, brainstorming, competitive analysis, project briefing
- **Commands**: `*create-project-brief`, `*perform-market-research`, `*brainstorm`

### 📋 **pm**
- **Role**: Product Manager
- **Use**: PRD creation, feature prioritization, roadmap planning
- **Commands**: `*create-prd`, `*shard-prd`, `*correct-course`

### 🎨 **ux-expert**
- **Role**: UX Designer & UI Specialist
- **Use**: UI/UX design, wireframes, front-end specifications
- **Commands**: `*create-front-end-spec`, `*generate-ui-prompt`

### 🏗️ **architect**
- **Role**: Solution Architect & Technical Leader
- **Use**: System design, architecture documents, technology selection
- **Commands**: `*create-full-stack-architecture`, `*document-project`

### 📝 **po**
- **Role**: Product Owner & Process Steward
- **Use**: Backlog management, story refinement, acceptance criteria
- **Commands**: `*execute-checklist-po`, `*validate-story-draft`

## How to Use SW Agent Team

### Basic Commands

```bash
# Get help and see all available commands
*help

# Switch to a specific agent
*agent pm

# Start a workflow
*workflow greenfield-fullstack

# Run a specific task
*task create-prd

# Execute a checklist
*checklist pm-checklist
```

### Common Workflows

#### For New Projects (Greenfield):
```bash
*agent analyst
*create-project-brief
*agent pm
*create-prd
*agent architect
*create-full-stack-architecture
```

#### For Existing Projects (Brownfield):
```bash
*agent architect
*document-project
*agent pm
*create-brownfield-prd
*agent architect
*create-brownfield-architecture
```

### Advanced Usage

#### Multi-Agent Collaboration:
```bash
# Start with orchestrator for guidance
*agent bmad-orchestrator

# Get workflow recommendations
*workflow-guidance

# Switch to specific agents as needed
*agent pm
*agent architect
```

#### Knowledge Base Access:
```bash
# Access full BMad knowledge base
*kb-mode

# Get contextual help
*chat-mode
```

## Customization Options

### Modifying Agent Behavior

You can customize the agent by editing the `sw-agent-team.md` file:

1. **Change Agent Names**: Update the `agent.name` field
2. **Modify Commands**: Add or remove commands in the `commands` section
3. **Adjust Personality**: Update the `persona` section
4. **Add Dependencies**: Include additional tasks/templates in `dependencies`

### Adding New Agents

To add new agents to your bundle:

1. **Create a new agent section** following the existing format
2. **Add to the agent list** in the team configuration
3. **Define capabilities** and commands
4. **Test the integration** with existing workflows

## Troubleshooting

### Agent Not Responding
- **Issue**: Agent doesn't activate or respond to commands
- **Solution**: Ensure you're using the `*` prefix for all commands
- **Check**: Verify the full content was pasted correctly

### Commands Not Working
- **Issue**: Specific commands return errors
- **Solution**: Check that the command exists in the agent's command list
- **Alternative**: Use `*help` to see available commands

### Content Too Long
- **Issue**: Cursor has trouble with very long prompts
- **Solution**: Split the content into smaller sections or use the file reference method

## Best Practices

### Session Management
- **Start fresh chats** for different workflows
- **Use clear context** when switching between agents
- **Save important outputs** before switching

### Workflow Planning
- **Start with analysis** for complex projects
- **Use checklists** for quality assurance
- **Document decisions** for future reference

### Performance Optimization
- **Use specific agents** for focused tasks
- **Load resources on-demand** rather than pre-loading
- **Keep context windows clean** by starting new chats

## Integration with BMad-Method

### File Structure Compatibility
```
your-project/
├── docs/
│   ├── prd.md
│   ├── architecture.md
│   └── front-end-spec.md
├── stories/
│   ├── 1.1.create-interactive-timeline-foundation.md
│   └── ...
├── tasks/
│   └── tasks.json
├── scripts/
│   └── prd.txt
└── sw-agent-team.md
```

### Workflow Integration
- **Documents**: PRDs, architecture docs, and stories are automatically recognized
- **Tasks**: Taskmaster integration for story management
- **Artifacts**: All generated documents follow BMad-Method standards

## Support and Resources

### Getting Help
- **Built-in Help**: Use `*help` command within the agent
- **Knowledge Base**: Access with `*kb-mode`
- **Workflow Guidance**: Use `*workflow-guidance` for recommendations

### Community Resources
- **BMad-Method Documentation**: Comprehensive guides and examples
- **Agent Templates**: Pre-built configurations for common use cases
- **Workflow Examples**: Sample projects and implementations

## Advanced Configuration

### Environment Variables
```bash
# For API integrations
ANTHROPIC_API_KEY=your_key_here
PERPLEXITY_API_KEY=your_key_here

# Agent customization
AGENT_MODE=custom
WORKFLOW_TIMEOUT=300000
```

### Custom Workflows
Create custom workflow configurations by extending the existing workflow templates with project-specific requirements and constraints.

### Integration Points
- **External APIs**: Configure API keys and endpoints
- **Database Connections**: Set up connection strings
- **Deployment Targets**: Configure build and deployment settings
- **Testing Frameworks**: Integrate with existing test suites

---

**Note**: This SW Agent Team configuration provides a complete fullstack development environment with all BMad-Method capabilities. The agent is designed to handle everything from initial project planning through development execution and deployment.

For questions or customization requests, use the agent's built-in help system with `*help` or access the knowledge base with `*kb-mode`.
