import { Camera, MessageCircleMore, PawPrint } from 'lucide-react';

export function PetLogo({ className = 'w-20 h-20' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 105" className={className} role="img" aria-label="Logo PetTradutor" fill="none">
      <defs>
        <linearGradient id="pet-neon" x1="8" y1="96" x2="112" y2="8" gradientUnits="userSpaceOnUse">
          <stop stopColor="#84cc16"/><stop offset=".48" stopColor="#22ff88"/><stop offset="1" stopColor="#00cfff"/>
        </linearGradient>
      </defs>
      <path d="M25 82C11 72 6 57 10 39 15 16 39 3 64 7c28 4 47 23 45 46-2 25-25 41-52 40-8 0-16-2-23-5L17 98l8-16Z" stroke="url(#pet-neon)" strokeWidth="5" strokeLinejoin="round" style={{filter:'drop-shadow(0 0 7px rgba(34,255,136,.85))'}}/>
      {/* cachorro */}
      <path d="M34 58c-5-2-8-9-6-16 2-8 9-12 16-10 4-6 13-8 20-4 8 4 11 13 8 21-3 9-12 14-21 12-6-1-11-5-13-10" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
      <path d="M37 35c-7 1-10 10-6 17 3 5 10 5 13-1" stroke="#a3e635" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="57" cy="42" r="2.4" fill="#fff"/>
      {/* gato */}
      <path d="M72 68c-2-9 2-17 9-20l2-8 7 6c6-1 11 3 12 9 1 8-5 15-14 16-6 1-12-1-16-3Z" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round"/>
      <circle cx="88" cy="57" r="1.8" fill="#fff"/>
      {/* ondas de som */}
      {[42,52,62,72].map((x,i)=><rect key={x} x={x} y={72-[8,16,22,12][i]} width="5" height={[16,32,44,24][i]} rx="2.5" fill={i<2?'#a3e635':'#22d3ee'} style={{filter:'drop-shadow(0 0 4px rgba(34,211,238,.9))'}}/>)}
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`font-display font-bold tracking-tight leading-none ${compact ? 'text-[21px]' : 'text-[42px] sm:text-5xl'}`}>
      <span className="text-white">Pet</span><span className="text-lime-400" style={{textShadow:'0 0 14px rgba(132,255,0,.65)'}}>Tradutor</span>
      <span className="relative inline-block align-top ml-0.5 text-cyan-300" aria-hidden="true">
        <svg width={compact ? 15 : 24} height={compact ? 12 : 18} viewBox="0 0 24 18" fill="none"><path d="M3 13a8 8 0 0 1 11-7M3 8a13 13 0 0 1 17-5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"/><circle cx="4" cy="16" r="2" fill="#a3e635"/></svg>
      </span>
    </span>
  );
}

export function BrandHero({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <PetLogo className={compact ? 'w-14 h-12 shrink-0' : 'w-24 h-20 shrink-0'} />
      <div className="min-w-0">
        <Wordmark compact={compact} />
        <p className={`${compact ? 'text-sm' : 'text-xl'} font-display font-semibold text-white leading-tight mt-1`}>Descubra o que<br/>seu pet quer dizer!</p>
        <div className="h-1 w-24 rounded-full bg-gradient-to-r from-lime-400 to-cyan-400 mt-2 shadow-[0_0_12px_rgba(132,255,0,.8)]" />
      </div>
    </div>
  );
}

const FEATURES = [
  { icon: MessageCircleMore, title: 'Traduza o latido', desc: 'e entenda a intenção do seu pet.' },
  { icon: Camera, title: 'Analise imagens', desc: 'e identifique o humor e o bem-estar.' },
  { icon: PawPrint, title: 'Saiba se ele está', desc: 'com fome, dor, ansiedade, querendo brincar e muito mais!' },
];

export function FeatureCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-2">
      {FEATURES.map(f => (
        <div key={f.title} className="neon-feature flex items-center gap-3 rounded-full rounded-r-[28px] border border-cyan-400/60 bg-blue-950/55 px-3 py-2 shadow-[0_0_18px_rgba(0,180,255,.22)]">
          <span className="grid place-items-center shrink-0 w-10 h-10 rounded-full border-2 border-lime-400 text-lime-300 shadow-[0_0_14px_rgba(132,255,0,.55)] bg-blue-900/70"><f.icon size={20} /></span>
          <p className={`${compact ? 'text-xs' : 'text-sm'} leading-tight text-cyan-50`}><b className="font-display text-white">{f.title}</b><br/><span className="font-semibold text-cyan-100/85">{f.desc}</span></p>
        </div>
      ))}
    </div>
  );
}

export function NeonWave({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 800 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-10 58 C150 5 250 92 420 48 S690 8 820 52" fill="none" stroke="#a3e635" strokeWidth="7" strokeLinecap="round" style={{filter:'drop-shadow(0 0 8px rgba(163,230,53,.9))'}}/>
      <path d="M-10 72 C170 25 280 100 450 62 S700 28 820 68" fill="none" stroke="#00cfff" strokeWidth="5" strokeLinecap="round" style={{filter:'drop-shadow(0 0 8px rgba(0,207,255,.9))'}}/>
    </svg>
  );
}
