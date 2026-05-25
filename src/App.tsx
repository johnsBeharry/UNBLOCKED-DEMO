import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const BASE_Y = [-20, 65, 150, 235];

const generateSlots = () => BASE_Y.map(y => ({
    x: (Math.random() - 0.5) * 30, // Random X jitter +/- 15px
    y: y + (Math.random() - 0.5) * 15, // Small Y jitter to protect titles +/- 7.5px
    r: (Math.random() - 0.5) * 7 // Random rotation +/- 3.5 deg
}));

const CARDS = [
    {
        id: "sys-01",
        tag: "UNBLOCKED // SYSTEM 01",
        index: "01",
        title: "OWNERSHIP",
        desc: "What does it mean to retain agency and possess something no one else can revoke in a system designed for dependence?",
        bg: "#f2ede4",
        text: "#1a1a1a"
    },
    {
        id: "sys-02",
        tag: "UNBLOCKED // SYSTEM 02",
        index: "02",
        title: "PERMANENCE",
        desc: "What changes when you create what cannot be undone — and when you embrace the decay of temporary platforms?",
        bg: "#1c2a22",
        text: "#eedec9"
    },
    {
        id: "sys-03",
        tag: "UNBLOCKED // SYSTEM 03",
        index: "03",
        title: "RESILIENCE",
        desc: "How do we build systems that endure shock, or do we blindly trade our autonomy for the convenience of fragile monoliths?",
        bg: "#df5333",
        text: "#ffffff"
    },
    {
        id: "sys-04",
        tag: "UNBLOCKED // SYSTEM 04",
        index: "04",
        title: "PEERS",
        desc: "How do we coordinate and preserve meaning in a living web of equals, completely free from hierarchies and central gatekeepers?",
        bg: "#0d1b2a",
        text: "#e0e1dd"
    }
];

const ExpandedContent = ({ card }: { card: typeof CARDS[0] }) => {
    const borderColor = card.text === '#1a1a1a' ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.2)';
    
    // Custom beautiful data per theme
    const content = {
        'sys-01': {
            manifesto: '"Autonomy is therefore the ground of the dignity of human and of every rational nature." — Immanuel Kant. Yet, hidden systems quietly govern our choices. We exist in environments designed for dependence. True ownership isn\'t about property—it\'s about retaining agency over our attention, identity, and the alternative ways we use to coordinate.',
            artists: [{ name: 'Satoshi_N', role: 'Architect' }, { name: '0xDAedalus', role: 'Digital Sculptor' }, { name: 'Void_Minter', role: 'Protocol Designer' }],
            events: ['Genesis Node Launch', 'Key Ceremony 0x01', 'Fork Resistance Drill'],
            blocks: ['THE VEIL OF IGNORANCE', 'PLATFORM DEPENDENCE', 'ILLUSION OF CONTROL']
        },
        'sys-02': {
            manifesto: 'People do not change because of information; they change because social norms change. Permanence is a cultural hack—shaping symbols and narratives that outlast the decay of temporary platforms. We build resilient structures to preserve meaning without institutional gatekeepers.',
            artists: [{ name: 'Archive_Node', role: 'Preserver' }, { name: 'IPFS_Weaver', role: 'Network Archeologist' }, { name: 'Chronos_7', role: 'Time Engineer' }],
            events: ['The Long Archive Sync', 'Decentralized Data Burial', 'Network Resurrection Test'],
            blocks: ['INFORMATION OVERLOAD', 'CULTURAL AMNESIA', 'LINK ROT FATIGUE']
        },
        'sys-03': {
            manifesto: 'An adequate amount of options is necessary for autonomy. When we prioritize frictionless convenience, we trade away our alternatives. Resilience is the deliberate practice of maintaining multiple paths, choosing robust networks over fragile, centralized monopolies.',
            artists: [{ name: 'Node_Guardian', role: 'Grid Analyst' }, { name: 'Mesh_Weaver', role: 'Protocol Operator' }, { name: 'Kinetic_Drift', role: 'Systems Visualizer' }],
            events: ['Local Network Blackout Drill', 'Peer-to-Peer Fallback', 'Redundancy Protocol Activation'],
            blocks: ['FRICTIONLESS TRAP', 'MONOLITHIC FRAGILITY', 'LOSS OF ALTERNATIVES']
        },
        'sys-04': {
            manifesto: 'Change the environment people think inside of, and behavior follows naturally. Hierarchies govern through force; peers coordinate through repetition, incentives, aesthetics, and participation. By hacking the culture of connectivity, we dismantle the invisible power structures above us.',
            artists: [{ name: 'P2P_Prophet', role: 'Consensus Builder' }, { name: 'Culture_Hacker', role: 'Memetics Architect' }, { name: 'Sybil_Resistor', role: 'Identity Guard' }],
            events: ['Mesh Network Expansion', 'Consensus Algorithm Update', 'The Drone Swarm Drill'],
            blocks: ['ECHO CHAMBER SECLUSION', 'MANUFACTURED CONSENSUS', 'MALICIOUS ACTORS']
        }
    }[card.id] || { manifesto: '', artists: [], events: [], blocks: [] };

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-16 md:mt-24 flex flex-col gap-16 md:gap-24 pb-32"
        >
            {/* Manifesto */}
            <section className="max-w-4xl">
                <h3 className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] mb-6 opacity-60">Manifesto</h3>
                <p className="text-3xl md:text-5xl font-bold leading-[1.15] tracking-tight">
                    {content.manifesto}
                </p>
            </section>

            {/* Custom Artefact Modules based on card.id */}
            
            {/* Poster Contest (sys-01 only) */}
            {card.id === 'sys-01' && (
                <section className="my-8 overflow-hidden relative" style={{ backgroundColor: card.text, color: card.bg }}>
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white opacity-10 mix-blend-overlay rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
                    <div className="p-8 md:p-12 lg:p-16 relative z-10 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-12">
                        <div className="max-w-4xl">
                            <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-5 opacity-70">PARTICIPATORY ARTEFACT // 01</div>
                            <h3 className="text-4xl md:text-6xl font-[900] uppercase tracking-tight mb-6">Poster Contests</h3>
                            <div className="text-lg md:text-xl opacity-90 leading-relaxed font-medium space-y-6">
                                <p>A recurring, open invitation for designers to engage with core hidden system concepts through visual culture instead of technical dogma.</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                                    <div>
                                        <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-2 opacity-60">THE JURY</div>
                                        <p className="text-base font-normal">Judged by a panel of trending artists, world-class designers, and creators from adjacent fields.</p>
                                    </div>
                                    <div>
                                        <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-2 opacity-60">THE BOOK</div>
                                        <p className="text-base font-normal">Curated top contest pieces with short texts and notes. Limited print as a lasting record of the movement.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button 
                            className="px-10 py-5 font-mono text-sm uppercase tracking-widest shrink-0 transition-opacity hover:opacity-70 group cursor-pointer flex items-center gap-2 mt-4 xl:mt-0"
                            style={{ backgroundColor: card.bg, color: card.text }}
                        >
                            Open Briefs <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>
                </section>
            )}

            {/* Creative Briefs (sys-02 only) */}
            {card.id === 'sys-02' && (
                <section className="my-8 overflow-hidden relative" style={{ backgroundColor: card.text, color: card.bg }}>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white opacity-5 mix-blend-overlay rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none"></div>
                    <div className="p-8 md:p-12 lg:p-16 relative z-10 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-12">
                        <div className="max-w-4xl">
                            <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-5 opacity-70">PARTICIPATORY ARTEFACT // 02</div>
                            <h3 className="text-4xl md:text-6xl font-[900] uppercase tracking-tight mb-6">Creative Briefs</h3>
                            <div className="text-lg md:text-xl opacity-90 leading-relaxed font-medium space-y-6">
                                <p>Translating complex network technology and systems principles into relatable topics of interest. A relatable frame for exploration that doesn't start with the technology.</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                                    <div>
                                        <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-2 opacity-60">FOR CREATORS</div>
                                        <p className="text-base font-normal">Documents, workshops, and framing discussions tailored for artists, designers, and content creators.</p>
                                    </div>
                                    <div>
                                        <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-2 opacity-60">COLLABORATION</div>
                                        <p className="text-base font-normal">Moving ideas upstream—letting culture form before product ideation and brand decisions.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Creative Block (sys-03 only) */}
            {card.id === 'sys-03' && (
                <section className="my-8 overflow-hidden relative border" style={{ backgroundColor: 'transparent', borderColor: card.text, color: card.text }}>
                    <div className="absolute inset-0 bg-white opacity-5 pointer-events-none"></div>
                    <div className="p-8 md:p-12 lg:p-16 relative z-10 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-12">
                        <div className="max-w-4xl">
                            <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-5 opacity-70">PARTICIPATORY ARTEFACT // 03</div>
                            <h3 className="text-4xl md:text-6xl font-[900] uppercase tracking-tight mb-6">Creative Block</h3>
                            <div className="text-lg md:text-xl opacity-90 leading-relaxed font-medium space-y-6">
                                <p>An interactive 1x1x1m physical artefact that invites artists and local creative communities to design one. "The Shared Spark" interacts via physical presence.</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                                    <div>
                                        <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-2 opacity-60">PHYSICAL INSTALLATIONS</div>
                                        <p className="text-base font-normal">Installed in public spaces, conferences, festivals, and galleries. Displayed permanently in a digital global gallery.</p>
                                    </div>
                                    <div>
                                        <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-2 opacity-60">BEHAVIORAL STATES</div>
                                        <p className="text-base font-normal">Reacts sequentially out-of-band: Idle, Approach (weak signal), Ownership (strong signal localized glow), and Departure (trailing light).</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <button 
                            className="px-10 py-5 font-mono text-sm uppercase tracking-widest shrink-0 transition-all hover:opacity-100 opacity-80 border group cursor-pointer flex items-center gap-2 mt-4 xl:mt-0"
                            style={{ borderColor: card.text }}
                        >
                            View Schematics <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>
                </section>
            )}

            {/* Vibe-Coded Probes (sys-04 only) */}
            {card.id === 'sys-04' && (
                <section className="my-8 overflow-hidden relative" style={{ backgroundColor: card.text, color: card.bg }}>
                    <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-white opacity-5 mix-blend-overlay rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
                    <div className="p-8 md:p-12 lg:p-16 relative z-10 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-12">
                        <div className="max-w-4xl">
                            <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-5 opacity-70">PARTICIPATORY ARTEFACT // 04</div>
                            <h3 className="text-4xl md:text-6xl font-[900] uppercase tracking-tight mb-6">Vibe-Coded Probes</h3>
                            <div className="text-lg md:text-xl opacity-90 leading-relaxed font-medium space-y-6">
                                <p>Visual and interactive probes that surface hidden system properties (entropy, irreversibility, energy limits) through pure atmospheric and aesthetic interaction.</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                                    <div>
                                        <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-2 opacity-60">AESTHETIC FEEDBACK</div>
                                        <p className="text-base font-normal">Creating a meaningful entry point for creatives who may not identify with technical or ideological language.</p>
                                    </div>
                                    <div>
                                        <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-2 opacity-60">EXPERIENTIAL</div>
                                        <p className="text-base font-normal">Learning by doing. Abstract constraints repeated over time and made public through participation and craft.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Artist Profiles & Events Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
                 <section>
                     <h3 className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] mb-8 border-b pb-4" style={{ borderColor }}>Artist Profiles</h3>
                     <div className="flex flex-col gap-8">
                        {content.artists.map((artist: any, i: number) => (
                            <div key={i} className="flex items-center gap-6 group cursor-pointer hover:opacity-70 transition-opacity">
                                <div className="w-16 h-16 rounded-[4px] shrink-0 opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all" style={{ backgroundColor: card.text }} />
                                <div>
                                    <div className="font-bold text-xl md:text-2xl mb-1 tracking-tight">{artist.name}</div>
                                    <div className="font-mono text-xs md:text-sm tracking-[0.1em] opacity-60">{artist.role}</div>
                                </div>
                            </div>
                        ))}
                     </div>
                 </section>
                 <section>
                     <h3 className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] mb-8 border-b pb-4" style={{ borderColor }}>Events & Pulses</h3>
                     <div className="flex flex-col gap-8">
                        {content.events.map((event: string, i: number) => (
                            <div key={i} className="flex justify-between items-end border-b pb-4 transition-colors hover:bg-black/5 cursor-pointer" style={{ borderColor }}>
                                <div>
                                    <div className="font-mono text-[10px] md:text-xs tracking-[0.15em] opacity-60 mb-2">2026.0{i+4}.1{i+2} // SECTOR {i+1}</div>
                                    <div className="font-bold text-lg md:text-xl tracking-tight">{event}</div>
                                </div>
                                <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] opacity-60 px-3 py-1 border rounded-[2px]" style={{ borderColor }}>Open</div>
                            </div>
                        ))}
                     </div>
                 </section>
            </div>

            {/* Creative Blocks */}
            <section>
                <h3 className="font-mono text-xs md:text-sm uppercase tracking-[0.2em] mb-8 border-b pb-4" style={{ borderColor }}>Creative Blocks</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {content.blocks.map((block: string, i: number) => (
                        <div key={i} className="p-8 md:p-10 border opacity-80 hover:opacity-100 transition-opacity cursor-pointer" style={{ borderColor }}>
                            <div className="font-mono text-[10px] md:text-xs tracking-[0.2em] mb-6 md:mb-12 opacity-50">Block 0{i+1}</div>
                            <div className="font-bold text-xl md:text-2xl uppercase leading-none tracking-tight">{block}</div>
                        </div>
                    ))}
                </div>
            </section>
        </motion.div>
    );
};

function Card({ 
    card, 
    listIndex,
    targetConfig, 
    isFlying, 
    isInitialLoad,
    isExpanded,
    onToggleExpand,
    onClick,
    key
}: { 
    card: typeof CARDS[0], 
    listIndex: number,
    targetConfig: { x: number, y: number, r: number },
    isFlying: boolean, 
    isInitialLoad: boolean,
    isExpanded: boolean,
    onToggleExpand: () => void,
    onClick: () => void,
    key?: string
}) {
    const depth = BASE_Y.length - 1 - listIndex;

    const animateState = isExpanded ? {
        width: "100%",
        height: "100%",
        x: 0,
        y: 0,
        rotateZ: 0,
        borderRadius: 0,
    } : isFlying ? {
        width: 780,
        height: 400,
        borderRadius: 4,
        y: typeof window !== 'undefined' ? -window.innerHeight * 0.8 : -800,
        x: typeof window !== 'undefined' ? -window.innerWidth * 0.1 : -200,
        rotateZ: targetConfig.r * 3,
    } : {
        width: 780,
        height: 400,
        borderRadius: 4,
        y: targetConfig.y,
        x: targetConfig.x,
        rotateZ: targetConfig.r,
    };

    const transitionState = isFlying ? {
        duration: 0.4,
        ease: "easeOut"
    } : {
        type: "spring", 
        bounce: 0.18,
        duration: 0.8,
        delay: (isInitialLoad && !isExpanded) ? listIndex * 0.15 : 0
    };

    // Keep it on top when expanded
    const zIndex = isExpanded ? 50 : listIndex + 10;

    return (
        <motion.div
            className={`absolute origin-center flex flex-col justify-start shadow-[0_15px_35px_rgba(0,0,0,0.4)] ${
                isExpanded ? 'px-[40px] py-[32px] md:px-[64px] md:py-[48px] overflow-x-hidden overflow-y-auto cursor-auto' : 'pt-[32px] pb-[32px] px-[48px] overflow-hidden cursor-pointer'
            }`}
            style={{ 
                zIndex, 
                backgroundColor: card.bg, 
                color: card.text 
            }}
            initial={{
                y: 1200,
                x: targetConfig.x - 20,
                rotateZ: targetConfig.r - 10,
                width: 780,
                height: 400
            }}
            animate={animateState}
            transition={transitionState}
            onClick={() => {
                if (!isExpanded) onClick();
            }}
        >
            <div 
                className="fixed inset-0 w-screen h-screen opacity-[0.05] pointer-events-none"
                style={{ 
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
                }}
            />
            
            <motion.div 
                className="fixed inset-0 w-screen h-screen bg-black pointer-events-none"
                initial={false}
                animate={{ opacity: (isFlying || isExpanded) ? 0 : depth * 0.12 }}
                transition={{ duration: 0.5 }}
            />

            <div className={`relative z-10 flex flex-col justify-start w-full max-w-5xl mx-auto ${isExpanded ? 'min-h-full' : 'h-full'}`}>
                <div className={`flex justify-between items-center border-b ${isExpanded ? 'pb-4 mb-6' : 'pb-3 mb-5'} shrink-0`} style={{ borderColor: card.text === '#1a1a1a' ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.2)'}}>
                    <span className={`font-[900] uppercase tracking-[0.05em] opacity-90 ${isExpanded ? 'text-[20px] md:text-[24px]' : 'text-[20px]'}`}>
                        {card.title}
                    </span>
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleExpand();
                        }}
                        className={`font-bold font-mono uppercase hover:opacity-60 transition-opacity flex items-center gap-2 cursor-pointer group ${isExpanded ? 'text-[18px] md:text-[20px]' : 'text-[16px]'}`}
                        style={{ pointerEvents: 'auto' }}
                    >
                        {isExpanded ? (
                            <>
                                <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 transition-transform group-hover:-translate-x-1" /> Exit
                            </>
                        ) : (
                            <>
                                Open <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </>
                        )}
                    </button>
                </div>
                
                <div className="shrink-0 max-w-2xl">
                    <p className={`leading-[1.5] tracking-tight ${card.id === 'sys-03' ? 'opacity-90' : 'opacity-80'} ${isExpanded ? 'text-[22px] md:text-[26px]' : 'text-[22px] max-w-xl'}`}>
                        {card.desc}
                    </p>
                </div>

                <AnimatePresence>
                    {isExpanded && <ExpandedContent card={card} />}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

export default function App() {
    const [stackOrder, setStackOrder] = useState(() => [...CARDS].reverse().map(c => c.id));
    const [slots, setSlots] = useState(generateSlots);
    const [flyingCard, setFlyingCard] = useState<string | null>(null);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [expandedCard, setExpandedCard] = useState<string | null>(null);

    useEffect(() => {
        const t = setTimeout(() => {
            setIsInitialLoad(false);
        }, 2000);
        return () => clearTimeout(t);
    }, []);

    const handleCardClick = (cardId: string) => {
        if (isAnimating || stackOrder[stackOrder.length - 1] === cardId || expandedCard) return;
        
        setIsAnimating(true);
        setFlyingCard(cardId);
        
        setTimeout(() => {
            setStackOrder(prev => {
                const newOrder = prev.filter(id => id !== cardId);
                newOrder.push(cardId);
                return newOrder;
            });
            setSlots(generateSlots());
            setFlyingCard(null);
            
            setTimeout(() => {
                setIsAnimating(false);
            }, 600); 
        }, 400); 
    };

    const handleToggleExpand = (cardId: string) => {
        setExpandedCard(prev => prev === cardId ? null : cardId);
    };

    return (
        <div className="fixed inset-0 w-screen h-screen bg-[#0b0b0b] overflow-hidden font-sans tracking-[-0.01em]">
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[120px] md:text-[180px] font-[900] text-[#1a1a1a] z-0 tracking-[-0.05em] select-none pointer-events-none text-center leading-none">
                UNBLOCKED
            </div>

            <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-[1]">
                {CARDS.map((card) => (
                    <Card 
                        key={card.id} 
                        card={card} 
                        listIndex={stackOrder.indexOf(card.id)}
                        targetConfig={slots[stackOrder.indexOf(card.id)]}
                        isFlying={flyingCard === card.id}
                        isInitialLoad={isInitialLoad}
                        isExpanded={expandedCard === card.id}
                        onToggleExpand={() => handleToggleExpand(card.id)}
                        onClick={() => handleCardClick(card.id)}
                    />
                ))}
            </div>

            <div className={`fixed bottom-8 left-8 text-[#333] font-mono text-[10px] md:text-[12px] tracking-[0.2em] uppercase z-0 pointer-events-none transition-opacity ${expandedCard ? 'opacity-0' : 'opacity-100'}`}>
                Tactile Interface System v2.0 // Hidden Archives
            </div>
            <div className={`fixed bottom-8 right-8 text-[#333] font-mono text-[10px] md:text-[12px] tracking-[0.2em] uppercase z-0 pointer-events-none transition-opacity ${expandedCard ? 'opacity-0' : 'opacity-100'}`}>
                Click Card to Rotate // Open to Unveil
            </div>
        </div>
    );
}
