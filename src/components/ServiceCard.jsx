import { Bone, Activity, Brain, Hand, HeartPulse, Monitor } from 'lucide-react';

const ICON_MAP = {Bone,Activity,Brain,Hand,HeartPulse,Monitor,};

export default function ServiceCard({ service, showDetails = false }) {
  const Icon = ICON_MAP[service.icon] || Activity;

  return (
    <div className="feature-card p-4 d-flex flex-column">
      <div className="icon-badge mb-3">
        <Icon size={24} />
      </div>
      <h5 className="fw-bold mb-2">{service.title}</h5>
      <p className="text-muted small mb-0">{service.summary}</p>
      {showDetails && (
        <p className="text-secondary small mt-3 pt-3 border-top mb-0">
          {service.details}
        </p>
      )}
    </div>
  );
}