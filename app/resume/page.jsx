import { FiDownload } from "react-icons/fi";
import { personalData } from "@/utils/data/personal-data";

const resumeUrl = personalData.resume;
const downloadName = personalData.resumeFilename;

export default function Resume() {
  return (
    <div className="flex min-h-[calc(100vh-10rem)] flex-col py-8">
      <div className="mb-6 flex flex-wrap items-center justify-center gap-3 print:hidden">
        <a
          href={resumeUrl}
          download={downloadName}
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-emerald-600 px-8 py-3 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
        >
          <FiDownload aria-hidden />
          Download resume
        </a>
        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
        >
          Open in new tab
        </a>
      </div>

      <iframe
        title="Resume — Ravi Pratap Singh"
        src={resumeUrl}
        className="min-h-[75vh] w-full flex-1 rounded-lg border border-border bg-muted shadow-inner"
      />
    </div>
  );
}
