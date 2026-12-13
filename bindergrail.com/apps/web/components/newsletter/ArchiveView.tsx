import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import type { Issue } from "@/lib/beehiiv";
import ArchiveEmpty from "./ArchiveEmpty";
import ArchiveHeader from "./ArchiveHeader";
import IssueArchive, { type Access } from "./IssueArchive";

// /newsletter composition (Ledger template). Data comes from the page.
export default function ArchiveView({
  issues,
  access,
}: {
  issues: Issue[];
  access: Access;
}) {
  return (
    <div className="flex flex-1 flex-col">
      <Band rhythm="none" className="pt-4 md:pt-6">
        <ArchiveHeader issueCount={issues.length} latestDate={issues[0]?.date} />
      </Band>
      <Band rhythm="tight" className="flex-1 pb-(--section-y)">
        <Container width="wide" column="content">
          {issues.length === 0 ? (
            <ArchiveEmpty />
          ) : (
            <IssueArchive issues={issues} access={access} />
          )}
        </Container>
      </Band>
    </div>
  );
}
