import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import type { IssueDetail } from "@/lib/beehiiv";
import IssueBody from "./IssueBody";
import IssueHeader from "./IssueHeader";
import IssuePager from "./IssuePager";
import IssueSubscribe from "./IssueSubscribe";
import RailBand from "./RailBand";
import RailLayout from "./RailLayout";
import { readingMinutes, type Neighbors } from "./format";

// /newsletter/[id] composition (Reader column on the Ledger rail). Data and
// the auth gate stay in the page.
export default function IssueView({
  issue,
  neighbors,
}: {
  issue: IssueDetail;
  neighbors: Neighbors;
}) {
  return (
    // The archive's violet rail continues behind the issue (RailBand).
    <div className="relative isolate flex flex-1 flex-col">
      <RailBand />
      <Band rule={false} rhythm="tight" className="pb-0!">
        <Container width="wide" column="content">
          <IssueHeader
            title={issue.title}
            date={issue.date}
            number={neighbors.entry?.number}
            minutes={readingMinutes(issue.content)}
          />
        </Container>
      </Band>
      <div className="flex-1 py-(--section-y-tight)">
        <Container width="wide" column="content">
          <RailLayout>
            <IssueBody html={issue.content} />
          </RailLayout>
        </Container>
      </div>
      <Band rhythm="tight">
        <Container width="wide" column="content">
          <RailLayout>
            <IssuePager older={neighbors.older} newer={neighbors.newer} />
          </RailLayout>
        </Container>
      </Band>
      <Band rhythm="tight">
        <Container width="wide" column="content">
          <IssueSubscribe />
        </Container>
      </Band>
    </div>
  );
}
