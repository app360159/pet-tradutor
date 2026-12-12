// Pet Tradutor v3 — modelo 3D do pet (cachorro ou gato) com fallback para a imagem 2D.
// O visualizador é o <model-viewer> carregado por CDN no index.html.
// Se o 3D não carregar (sem internet ou sem WebGL), a imagem 2D aparece no lugar.
import { createElement, useEffect, useRef, useState } from 'react';
import dogGlb from '../assets/dog-3d.glb?url';
import catGlb from '../assets/cat-3d.glb?url';
import cachorroImg from '../assets/cachorro-oculos.webp';

interface Props {
  especie: 'Cão' | 'Gato';
  className?: string;
}

export default function Pet3D({ especie, className }: Props) {
  const [carregou, setCarregou] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const ref = useRef<HTMLElement | null>(null);
  const src = especie === 'Gato' ? catGlb : dogGlb;
  const alt = especie === 'Gato' ? 'Gato 3D de óculos escuros coloridos' : 'Cachorro 3D de óculos escuros coloridos';

  useEffect(() => {
    setCarregou(false);
    setFalhou(false);
    const el = ref.current;
    if (!el) return;
    const onLoad = () => setCarregou(true);
    const onError = () => setFalhou(true);
    el.addEventListener('load', onLoad);
    el.addEventListener('error', onError);
    // Se o model-viewer não existir (CDN bloqueado), cai para a imagem
    const t = window.setTimeout(() => {
      if (!customElements.get('model-viewer')) setFalhou(true);
    }, 6000);
    return () => {
      el.removeEventListener('load', onLoad);
      el.removeEventListener('error', onError);
      window.clearTimeout(t);
    };
  }, [src]);

  if (falhou) {
    return <img src={cachorroImg} alt={alt} className={className} loading="lazy" />;
  }

  return (
    <div className={`relative ${className ?? ''}`}>
      {!carregou && (
        <img src={cachorroImg} alt={alt} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      )}
      {createElement('model-viewer' as never, {
        ref,
        src,
        alt,
        'auto-rotate': true,
        'camera-controls': true,
        'disable-zoom': true,
        'shadow-intensity': '0',
        'interaction-prompt': 'none',
        style: { width: '100%', height: '100%', display: 'block', background: 'transparent', opacity: carregou ? 1 : 0, transition: 'opacity 0.5s' },
      })}
    </div>
  );
}
