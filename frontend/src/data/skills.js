import {
    Atom,
    FileCode,
    Zap,
    Palette,
    Hexagon,
    Code2,
    Database,
    Box,
    GitBranch,
    Cloud,
    Pen,
    Cpu,
    Link as LinkIcon,
    Sparkles,
    Binary,
    Layers,
} from 'lucide-react'

export const skillCategories = [
    {
        title: 'Frontend',
        skills: [
            { name: 'React', icon: Atom },
            { name: 'TypeScript', icon: FileCode },
            { name: 'Next.js', icon: Layers },
            { name: 'Tailwind', icon: Palette },
        ],
    },
    {
        title: 'Backend',
        skills: [
            { name: 'Node.js', icon: Hexagon },
            { name: 'Python', icon: Code2 },
            { name: 'PostgreSQL', icon: Database },
            { name: 'FastAPI', icon: Zap },
        ],
    },
    {
        title: 'AI / ML',
        skills: [
            { name: 'PyTorch', icon: Cpu },
            { name: 'LangChain', icon: LinkIcon },
            { name: 'OpenAI', icon: Sparkles },
            { name: 'TensorFlow', icon: Binary },
        ],
    },
    {
        title: 'Tooling',
        skills: [
            { name: 'Docker', icon: Box },
            { name: 'Git', icon: GitBranch },
            { name: 'AWS', icon: Cloud },
            { name: 'Figma', icon: Pen },
        ],
    },
]