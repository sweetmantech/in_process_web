import type { TimelineMoment } from "@/types/moment";
import useViewport from "@/hooks/useViewport";
import MomentListRow from "./MomentListRow";
import MobileMomentListRow from "./MobileMomentListRow";

type Props = {
  moments: TimelineMoment[];
  dateLabel: string;
};

const headerClass =
  "border-b border-[#e4e0d7] bg-[#f7f5f0] px-3.5 py-3 text-left font-mono text-[10px] font-normal uppercase tracking-[0.08em] text-[#6e6a60]";

const MomentsListView = ({ moments, dateLabel }: Props) => {
  const isMobile = useViewport() === "mobile";

  if (isMobile) {
    return (
      <ul className="rounded-lg border border-[#e4e0d7] bg-[#fbfaf7] px-3">
        {moments.map((moment) => (
          <MobileMomentListRow key={moment.id} moment={moment} />
        ))}
      </ul>
    );
  }

  const columns = [
    { label: "Moment", width: "50%" },
    { label: dateLabel, width: "18%" },
    { label: "Price", width: "12%" },
    { label: "Comments", width: "8%" },
    { label: "", width: "12%" },
  ];

  return (
    <div className="overflow-x-auto rounded-lg border border-[#e4e0d7] bg-[#fbfaf7]">
      <table className="w-full min-w-[760px] border-separate border-spacing-0 [&_tbody_tr:last-child_td]:border-b-0 [&_tbody_tr:last-child_th]:border-b-0">
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.label || "actions"}
                scope="col"
                style={{ width: column.width }}
                className={headerClass}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {moments.map((moment) => (
            <MomentListRow key={moment.id} moment={moment} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MomentsListView;
