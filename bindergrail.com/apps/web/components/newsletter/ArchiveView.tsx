import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import type { Issue } from "@/lib/beehiiv";
import ArchiveEmpty from "./ArchiveEmpty";
import ArchiveHeader from "./ArchiveHeader";
import IssueArchive from "./IssueArchive";
import RailBand from "./RailBand";

// /newsletter composition (Ledger template). Data comes from the page.
export default function ArchiveView({
  issues,
  isLoggedIn,
}: {
  issues: Issue[];
  isLoggedIn: boolean;
}) {
  return (
    // One isolated block so the rail band can run behind the header, the
    // filter and every month of the ledger as a single violet column.
    <div className="relative isolate flex flex-1 flex-col">
      <RailBand />
      <Band rule={false} rhythm="tight">
        <Container width="wide" column="content">
          <ArchiveHeader issueCount={issues.length} latestDate={issues[0]?.date} />
        </Container>
      </Band>
      <Band rule={false} rhythm="none" className="flex-1 pb-(--section-y)">
        <Container width="wide" column="content">
          {issues.length === 0 ? (
            <ArchiveEmpty />
          ) : (
            <IssueArchive issues={issues} isLoggedIn={isLoggedIn} />
          )}
        </Container>
      </Band>
    </div>
  );
}
