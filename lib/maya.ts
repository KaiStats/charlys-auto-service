/**
 * Maya's on/off switch. While true, her chat and voice are off everywhere and use no AI credit:
 * both API routes refuse before calling Claude or ElevenLabs, and the page shows the phone
 * number and request form in her place. Set it to false and publish to bring her back.
 */
export const MAYA_PAUSED: boolean = true;
