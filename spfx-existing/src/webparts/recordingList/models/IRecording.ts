export interface IRecording {
  name:string;
  id: string;
  createdDateTime: string;
  recordingContentUrl: string;
  meetingOrganizer?: {
    id: string;
    displayName: string;
  };
}
