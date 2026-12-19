export const personalConfig = {
  projectName: 'Somewhere In Between',
  senderName: 'Arman',
  recipientName: 'Sana',
  recipientNickname: 'Sanuu',
  mainTagline: 'Between what was, what is, and what could be.',
  secondaryTagline: 'Some things take time. Some feelings grow quietly.',
  finalTagline: 'To be continued... ♡',
  enableVirtualHug: true,
  enableSecretSurprise: true,
  enableLetterDownload: true,
  enableReducedMotion: true,
};

export const recipient = personalConfig.recipientNickname.trim() || personalConfig.recipientName.trim();
