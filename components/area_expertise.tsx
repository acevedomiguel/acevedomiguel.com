export default function AreaExpertise() {
  return (
    <div>
      <h2
        id="expertise"
        className="editorial-ui mb-3.5 text-[16.5px] font-semibold sm:text-lg"
      >
        Areas of expertise
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div>
          <h3 className="editorial-ui text-sm font-medium text-gray-900 mb-2">
            Architectural Design
          </h3>
          <ul className="expertise-list text-gray-600 space-y-1.5">
            <li>Serverless &amp; Event-Driven Architecture</li>
            <li>IoT Platforms &amp; Device Integration</li>
            <li>Multi-Region, High-Availability Systems</li>
          </ul>
        </div>

        <div>
          <h3 className="editorial-ui text-sm font-medium text-gray-900 mb-2">
            DevOps &amp; Automation
          </h3>
          <ul className="expertise-list text-gray-600 space-y-1.5">
            <li>CI/CD Pipeline Design &amp; Optimization</li>
            <li>Infrastructure as Code (CDK &amp; Terraform)</li>
            <li>Observability &amp; Production Operations</li>
          </ul>
        </div>

        <div>
          <h3 className="editorial-ui text-sm font-medium text-gray-900 mb-2">
            Strategic Leadership
          </h3>
          <ul className="expertise-list text-gray-600 space-y-1.5">
            <li>Cloud Cost Optimization</li>
            <li>Technical Leadership &amp; Mentoring</li>
            <li>Platform Modernization</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
