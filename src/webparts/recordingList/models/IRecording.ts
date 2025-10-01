export interface IRecording {
  id: string;
  createdDateTime: string;
  recordingContentUrl: string;
  meetingOrganizer?: {
    id: string;
    displayName: string;
  };
}
