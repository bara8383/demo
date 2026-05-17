export default function WorkflowPanel({ workflows }) {
  return (
    <div className="workflow-list">
      {workflows.map((workflow) => (
        <article key={workflow.name} className="workflow-item">
          <h4>{workflow.name}</h4>
          <p>{workflow.description}</p>
          <button>Launch</button>
        </article>
      ))}
    </div>
  );
}
