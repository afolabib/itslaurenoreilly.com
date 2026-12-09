import { motion } from 'framer-motion';

interface Props {
  size?: 'lg' | 'sm' | 'xs';
  color?: string;
}

export default function FreemiCharacter({ size = 'lg', color = '#C1122F' }: Props) {
  const body = size === 'lg' ? 120 : size === 'sm' ? 64 : 28;
  const eyeSize = size === 'lg' ? 28 : size === 'sm' ? 16 : 7;
  const radius = size === 'lg' ? 32 : size === 'sm' ? 16 : 7;
  const armW = size === 'lg' ? 10 : size === 'sm' ? 5 : 2;
  const armH = size === 'lg' ? 28 : size === 'sm' ? 14 : 6;
  const legW = size === 'lg' ? 10 : size === 'sm' ? 5 : 2;
  const legH = size === 'lg' ? 22 : size === 'sm' ? 11 : 5;
  const isLg = size === 'lg';
  const totalW = body + (size === 'xs' ? 8 : 40);

  const darker = color === '#FFFFFF' ? '#E8E4E1' : '#8A0F24';

  return (
    <div className="relative flex flex-col items-center" style={{ width: totalW, height: body + legH + 12 }}>
      <motion.div
        animate={{ rotate: [0, -15, 0, 10, 0], backgroundColor: color }}
        transition={{ rotate: { duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }, backgroundColor: { duration: 0.5 } }}
        className="absolute"
        style={{ width: armW, height: armH, left: totalW / 2 - body / 2 - armW - 2, top: body * 0.45, transformOrigin: 'top center', borderRadius: armW }}
      />
      <motion.div
        animate={{ rotate: [0, 15, 0, -10, 0], backgroundColor: color }}
        transition={{ rotate: { duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2, delay: 0.3 }, backgroundColor: { duration: 0.5 } }}
        className="absolute"
        style={{ width: armW, height: armH, right: totalW / 2 - body / 2 - armW - 2, top: body * 0.45, transformOrigin: 'top center', borderRadius: armW }}
      />
      <motion.div
        animate={{ y: [0, -4, 0], background: `linear-gradient(135deg, ${color}, ${darker})` }}
        transition={{ y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }, background: { duration: 0.5 } }}
        className="relative flex items-center justify-center"
        style={{ width: body, height: body, borderRadius: radius, boxShadow: `0 8px 32px ${color === '#FFFFFF' ? 'rgba(255,255,255,0.4)' : 'rgba(193,18,47,0.3)'}, inset 0 2px 0 rgba(255,255,255,0.15)` }}
      >
        <motion.div
          animate={{ scaleY: [1, 1, 0.08, 1, 1] }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1], ease: 'easeInOut' }}
          style={{ width: eyeSize, height: eyeSize, borderRadius: '50%', background: color === '#FFFFFF' ? '#C1122F' : 'rgba(255,255,255,0.9)' }}
        />
      </motion.div>
      <div className="flex items-start" style={{ gap: isLg ? 20 : 10, marginTop: -2 }}>
        <motion.div
          animate={{ rotate: [0, 8, 0, -8, 0], backgroundColor: color }}
          transition={{ rotate: { duration: 1.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }, backgroundColor: { duration: 0.5 } }}
          style={{ width: legW, height: legH, borderRadius: legW, transformOrigin: 'top center' }}
        />
        <motion.div
          animate={{ rotate: [0, -8, 0, 8, 0], backgroundColor: color }}
          transition={{ rotate: { duration: 1.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3, delay: 0.2 }, backgroundColor: { duration: 0.5 } }}
          style={{ width: legW, height: legH, borderRadius: legW, transformOrigin: 'top center' }}
        />
      </div>
    </div>
  );
}
