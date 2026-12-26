export const projects = [
    {
        id: 'neural-search',
        index: '01',
        title: 'Neural Search Engine',
        tagline: 'Semantic search over personal knowledge',
        description:
            'Production RAG system combining vector embeddings with hybrid retrieval. 2M+ documents, sub-200ms latency.',
        tags: ['Python', 'FastAPI', 'OpenAI', 'Pinecone'],
        year: '2025',
        accent: 'from-indigo-500/30 via-violet-500/20 to-transparent',
    },
    {
        id: 'streamforge',
        index: '02',
        title: 'StreamForge',
        tagline: 'Real-time event streaming platform',
        description:
            'Distributed event streaming with exactly-once semantics. 50k events/sec across a fleet of Go workers.',
        tags: ['Go', 'Kafka', 'PostgreSQL', 'Docker'],
        year: '2024',
        accent: 'from-blue-500/30 via-cyan-500/20 to-transparent',
    },
    {
        id: 'lumina',
        index: '03',
        title: 'Lumina',
        tagline: 'AI-native design system',
        description:
            'Design system with LLM-powered component generation. Paste a description, get accessible components in seconds.',
        tags: ['React', 'TypeScript', 'Tailwind', 'Claude'],
        year: '2024',
        accent: 'from-violet-500/30 via-fuchsia-500/20 to-transparent',
    },
    {
        id: 'vault',
        index: '04',
        title: 'Vault',
        tagline: 'Zero-knowledge secret manager',
        description:
            'End-to-end encrypted secret management for teams. Client-side encryption means we never see your data.',
        tags: ['Rust', 'WebAssembly', 'PostgreSQL', 'SvelteKit'],
        year: '2023',
        accent: 'from-emerald-500/30 via-teal-500/20 to-transparent',
    },
]