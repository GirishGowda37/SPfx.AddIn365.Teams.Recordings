import { useState, useEffect } from "react";
import { WebPartContext } from "@microsoft/sp-webpart-base";
import { MSGraphClientV3 } from "@microsoft/sp-http";
import { IRecording } from "../models/IRecording";

interface IRecordingState {
  recordings: IRecording[];
  loading: boolean;
  error: string | null;
}

export const useRecordings = (context: WebPartContext): IRecordingState => {
  const [myRecordings, setMyRecordings] = useState<IRecordingState>({
    recordings: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchRecordings = async () => {
      setMyRecordings(prev => ({ ...prev, loading: true, error: null }));

      try {
        const client: MSGraphClientV3 = await context.msGraphClientFactory.getClient("3");

        const response: any = await client.api("/me/drive/root:/Recordings:/children").get();

        const recordings: IRecording[] = response.value.map((item: any) => ({
          id: item.id,
          name: item.name,
          createdDateTime: item.createdDateTime,
          recordingContentUrl: item["@microsoft.graph.downloadUrl"],
          meetingOrganizer: {
            id: item.createdBy?.user?.id || "",
            displayName: item.createdBy?.user?.displayName || "Unknown",
          },
        }));

        setMyRecordings({ recordings, loading: false, error: null });
      } catch (err: any) {
        setMyRecordings({ recordings: [], loading: false, error: err.message });
      }
    };

    fetchRecordings().catch(err => console.error(err));
  }, [context]);

  return myRecordings;
};
