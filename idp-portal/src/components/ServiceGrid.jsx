const badgeClass = {
  healthy: 'badge badge-healthy',
  warning: 'badge badge-warning',
  critical: 'badge badge-critical',
};

export default function ServiceGrid({ services }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Owner</th>
          <th>Tier</th>
          <th>Health</th>
        </tr>
      </thead>
      <tbody>
        {services.map((service) => (
          <tr key={service.name}>
            <td>{service.name}</td>
            <td>{service.owner}</td>
            <td>{service.tier}</td>
            <td>
              <span className={badgeClass[service.health]}>{service.health}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
