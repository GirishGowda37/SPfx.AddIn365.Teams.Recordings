import * as React from "react";
import { WebPartContext } from "@microsoft/sp-webpart-base";

import { useRecordings } from "../hooks/useRecordings";
import { PersonalRecordings } from "./PersonalRecordings/PersonalRecordings";

interface IRecordingListProps {
  context: WebPartContext;
}

const RecordingList: React.FC<IRecordingListProps> = ({ context }) => {
  const recordingsState = useRecordings(context);

  return (
    <PersonalRecordings
      recordings={recordingsState.recordings}
      loading={recordingsState.loading}
      error={recordingsState.error}
    />
  );
};

export default RecordingList;
