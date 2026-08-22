import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

const NODES = [
  { id: 'you', label: 'You', x: 50, y: 50, isYou: true, connections: [1, 2, 3] },
  { id: 'alex', label: 'Alex', x: 25, y: 25, isYou: false, connections: [0, 4] },
  { id: 'mia', label: 'Mia', x: 75, y: 30, isYou: false, connections: [0, 4, 5] },
  { id: 'sam', label: 'Sam', x: 20, y: 70, isYou: false, connections: [0] },
  { id: 'leo', label: 'Leo', x: 65, y: 70, isYou: false, connections: [1, 2] },
  { id: 'nina', label: 'Nina', x: 85, y: 60, isYou: false, connections: [2] },
];

const CHALLENGES = [
  'Ask a classmate about a subject you both find interesting.',
  'Compliment someone on their work or idea today.',
  'Send a message to a friend you haven\'t spoken to this week.',
  'Introduce yourself to someone new in your class.',
  'Share a useful resource with your study group.',
  'Ask your teacher one genuine question after class.',
];

function NetworkViz() {
  const svgRef = useRef<SVGSVGElement>(null);
  const width = 300;
  const height = 220;

  const absNodes = NODES.map(n => ({
    ...n,
    ax: (n.x / 100) * width,
    ay: (n.y / 100) * height,
  }));

  return (
    <div className="flex justify-center">
      <svg
        ref={svgRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
        aria-label="Social connection network visualization"
        role="img"
      >
        {/* Connection lines */}
        {absNodes.flatMap(node =>
          node.connections.map(targetIdx => {
            const target = absNodes[targetIdx];
            if (!target || node.id >= target.id) return null;
            return (
              <motion.line
                key={`${node.id}-${target.id}`}
                x1={node.ax} y1={node.ay}
                x2={target.ax} y2={target.ay}
                stroke="rgba(139,92,246,0.2)"
                strokeWidth="1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            );
          })
        )}

        {/* Nodes */}
        {absNodes.map((node, i) => (
          <motion.g
            key={node.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{ transformOrigin: `${node.ax}px ${node.ay}px` }}
          >
            {node.isYou && (
              <motion.circle
                cx={node.ax} cy={node.ay}
                r={22}
                fill="rgba(124,58,237,0.08)"
                stroke="rgba(139,92,246,0.3)"
                strokeWidth="1"
                animate={{ r: [22, 26, 22] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}
            <circle
              cx={node.ax} cy={node.ay}
              r={node.isYou ? 12 : 7}
              fill={node.isYou
                ? 'radial-gradient(circle, #A78BFA, #7C3AED)'
                : 'rgba(139,92,246,0.4)'}
              style={{
                fill: node.isYou ? '#8B5CF6' : 'rgba(139,92,246,0.35)',
                stroke: node.isYou ? '#C4B5FD' : 'rgba(139,92,246,0.5)',
                strokeWidth: node.isYou ? 2 : 1,
                boxShadow: node.isYou ? '0 0 20px rgba(124,58,237,0.6)' : 'none',
                filter: node.isYou ? 'drop-shadow(0 0 8px rgba(124,58,237,0.6))' : 'none',
              }}
            />
            <text
              x={node.ax}
              y={node.ay + (node.isYou ? 22 : 18)}
              textAnchor="middle"
              fill="rgba(255,255,255,0.5)"
              fontSize={9}
              fontFamily="Inter"
            >
              {node.label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

export default function CampusConnect() {
  const { data, acceptSocialSpark } = useApp();
  const { showToast } = useToast();
  const [challengeIdx] = useState(0);
  const [accepted, setAccepted] = useState(data.socialSpark.accepted);

  const challenge = CHALLENGES[challengeIdx];

  const handleAccept = () => {
    acceptSocialSpark();
    setAccepted(true);
    showToast('Social Spark accepted! 🤝 Small connection, big impact.', 'success', '🤝');
  };

  return (
    <section id="campusconnect" className="relative py-24 px-4">
      <div
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          width: 600, height: 400,
          background: 'radial-gradient(ellipse at left top, rgba(34,211,238,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="section-label mb-3" style={{ color: '#22D3EE' }}>CampusConnect</div>
          <h2
            className="font-heading font-bold text-white mb-3"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}
          >
            Small connections make
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #22D3EE, #38BDF8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              campus feel like home.
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Network viz */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
            style={{ borderColor: 'rgba(34,211,238,0.15)' }}
          >
            <div className="text-xs text-cp-cyan font-body uppercase tracking-wide mb-6">
              Your Connection Network
            </div>
            <NetworkViz />
            <div className="mt-6 flex items-center justify-center gap-6 text-xs text-white/30 font-body">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-cp-violet-bright" />
                <span>You</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-cp-violet/50" />
                <span>Connections</span>
              </div>
            </div>

            {/* Social score */}
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { label: 'Connections', value: '5', color: '#22D3EE' },
                { label: 'Spark Streak', value: `🔥 ${data.socialSpark.streak}`, color: '#F59E0B' },
                { label: 'Social Score', value: `${Math.round((data.wellness.social / 10) * 100)}%`, color: '#8B5CF6' },
              ].map(item => (
                <div key={item.label} className="glass rounded-xl p-3">
                  <div className="font-heading font-bold text-white">{item.value}</div>
                  <div className="text-xs font-body mt-0.5" style={{ color: item.color }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Social Spark */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-5"
          >
            {/* Today's challenge */}
            <div
              className="glass-card p-6"
              style={{ borderColor: 'rgba(34,211,238,0.2)' }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">✨</span>
                <h3 className="font-heading font-semibold text-white">Today's Social Spark</h3>
              </div>

              <p className="text-white/80 font-body leading-relaxed mb-5">
                "{challenge}"
              </p>

              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🔥</span>
                  <div>
                    <div className="text-cp-gold font-heading font-bold">{data.socialSpark.streak} days</div>
                    <div className="text-white/30 text-xs font-body">Social Spark Streak</div>
                  </div>
                </div>
              </div>

              <motion.button
                onClick={accepted ? undefined : handleAccept}
                disabled={accepted}
                className="w-full py-3.5 font-heading font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-all"
                style={{
                  background: accepted
                    ? 'rgba(16,185,129,0.15)'
                    : 'linear-gradient(135deg, #0891B2, #06B6D4)',
                  border: `1px solid ${accepted ? 'rgba(16,185,129,0.3)' : 'rgba(34,211,238,0.3)'}`,
                  color: accepted ? '#34D399' : 'white',
                  cursor: accepted ? 'default' : 'pointer',
                }}
                id="accept-challenge-btn"
                whileHover={!accepted ? { scale: 1.02 } : {}}
                whileTap={!accepted ? { scale: 0.98 } : {}}
              >
                {accepted ? '✓ Challenge Accepted!' : 'Accept Challenge →'}
              </motion.button>
            </div>

            {/* Connection tip */}
            <div
              className="glass-card p-5"
              style={{ borderColor: 'rgba(139,92,246,0.15)' }}
            >
              <div className="text-xs text-cp-violet-glow font-body uppercase tracking-wide mb-3">AI Insight</div>
              <p className="text-white/70 text-sm font-body leading-relaxed">
                Your social connection score is <strong className="text-white">
                  {data.wellness.social}/10
                </strong>. 
                {data.wellness.social <= 5
                  ? ' Small daily interactions — even a 5-minute conversation — measurably improve mood and reduce academic stress.'
                  : ' You\'re building good social momentum. Keep nurturing these connections during busy study weeks.'}
              </p>
            </div>

            {/* Impact stats */}
            <div className="glass-card p-5">
              <div className="text-xs text-white/30 font-body uppercase tracking-wide mb-4">Why This Matters</div>
              <div className="space-y-3">
                {[
                  { stat: '+18%', desc: 'Higher academic satisfaction with 2+ close campus connections', color: '#22D3EE' },
                  { stat: '4 days', desc: 'Average Social Spark streak builds lasting habits', color: '#F59E0B' },
                ].map(item => (
                  <div key={item.stat} className="flex items-center gap-3">
                    <div className="font-heading font-bold text-lg flex-shrink-0" style={{ color: item.color }}>
                      {item.stat}
                    </div>
                    <div className="text-white/50 text-xs font-body">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
