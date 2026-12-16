import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What can be listed",
};
export default function Guidelines() {
  return (
    <div className="page-container">
      <h1 className="heading-1">What can be listed</h1>
      <p className="section">
        Anyone can add an open source project. These rules keep the site useful for
        the people looking for a project to help with.
      </p>

      <h2 className="heading-2">A project needs</h2>
      <ul className="list-disc list-inside mb-4">
        <li>A public GitHub repository.</li>
        <li>An open source licence.</li>
        <li>To be a real project: something with code, not a placeholder or an empty demo.</li>
        <li>No spam, malware or harmful content.</li>
      </ul>

      <h2 className="heading-2">If a project breaks these rules</h2>
      <p className="section">
        It is hidden from the site. The owner can get in touch and we will explain what
        happened and what would need to change before it can be listed again.
      </p>
    </div>
  );
}
