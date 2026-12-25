import { AGENT_MAP, type AgentId } from '../../data/mcpAgents';

interface IconProps {
  id: AgentId;
  className?: string;
}

export function HubEmblemLogo({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <img
      src="/logo.svg"
      alt="UI HUB"
      className={`${className} object-contain select-none`}
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

export function AgentIcon({ id, className = 'w-6 h-6' }: IconProps) {
  const agent = AGENT_MAP[id];
  const isCursor = id === 'cursor';

  return (
    <img
      src={agent.logo}
      alt={agent.name}
      aria-hidden="true"
      className={`${className} object-contain select-none ${isCursor ? 'brightness-0 invert' : ''}`}
    />
  );
}
