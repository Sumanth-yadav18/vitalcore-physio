export default function TeamCard({ member, showSpecialty = false }) {
  return (
    <div className="feature-card overflow-hidden d-flex flex-column">
      <img
        src={member.image}
        alt={member.name}
        className="team-photo"
        loading="lazy"
      />
      <div className="p-4 flex-grow-1 d-flex flex-column">
        <h5 className="fw-bold mb-1">{member.name}</h5>
        <p className="text-brand fw-semibold small mb-2">{member.role}</p>
        <p className="text-muted small mb-1">{member.qualification}</p>
        <p className="text-secondary small mb-0 fw-medium">{member.experience}</p>
        {showSpecialty && (
          <p className="text-muted small mt-3 pt-3 border-top mb-0">
            {member.specialty}
          </p>
        )}
      </div>
    </div>
  );
}