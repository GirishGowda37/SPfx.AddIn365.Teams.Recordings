import * as React from "react";
import { ShimmeredDetailsList } from "@fluentui/react/lib/ShimmeredDetailsList";
import { IColumn } from "@fluentui/react/lib/DetailsList";
import { Link, Text, Stack } from "@fluentui/react";
import { IRecording } from "../../models/IRecording";
import * as strings from 'RecordingListWebPartStrings';

interface IPersonalRecordingsProps {
  recordings: IRecording[];
  loading: boolean;
  error: string | null;
}

export const PersonalRecordings: React.FC<IPersonalRecordingsProps> = ({ recordings, loading, error }) => {
  const columns: IColumn[] = [
    {
      key: "name",
      name: "Name",
      fieldName: "name",
      minWidth: 700,
      maxWidth: 700,
      isResizable: true,
      onRender: (item: IRecording) => <Text>{item.name || "Unknown"}</Text>,
    },
    {
      key: "organizer",
      name: strings.CreatedByText,
      fieldName: "meetingOrganizer",
      minWidth: 70,
      isResizable: true,
      onRender: (item: IRecording) => <Text>{item.meetingOrganizer?.displayName || "Unknown"}</Text>,
    },
    {
      key: "created",
      name: "Created Date",
      fieldName: "createdDateTime",
      minWidth: 70,
      isResizable: true,
      onRender: (item: IRecording) => <Text>{new Date(item.createdDateTime).toLocaleString()}</Text>,
    },
    {
      key: "recording",
      name: "Recording",
      fieldName: "recordingContentUrl",
      minWidth: 200,
      isResizable: true,
      onRender: (item: IRecording) => (
        <Link href={item.recordingContentUrl} target="_blank" underline>
          {strings.ViewDownloadButtonText}
        </Link>
      ),
    },
  ];

  if (error) return <Text style={{ color: "red" }}>{strings.ErrorPrefix}{error}</Text>;

  return (
    <Stack tokens={{ childrenGap: 15 }}>
      <Text variant="xLarge">{strings.PageTitle}</Text>
      <ShimmeredDetailsList
        items={recordings}
        columns={columns}
        setKey="set"
        enableShimmer={loading}
        selectionMode={0}
      />
      {!loading && recordings.length === 0 && (
        <Text>{strings.NoRecordingsMessage}</Text>
      )}
    </Stack>
  );
};
