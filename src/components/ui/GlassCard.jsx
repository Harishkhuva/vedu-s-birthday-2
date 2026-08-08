export function GlassCard({ children, className = '', glow = false, dark = false }) {
    return (<div className={`${dark ? 'glass-dark' : 'glass'} rounded-3xl ${glow ? 'shadow-premium' : 'shadow-glass'} ${className}`}>
      {children}
    </div>);
}
