import React from 'react'

type recently_downloaded_files = {
  fileName: string;
  fileUrl: string;
  formattedSize: string;
  size: number;
  roomId: string;
  downloadedAt: string;
};

function RecentlyDownFile({recently_downloaded}:{recently_downloaded:recently_downloaded_files[]}) {
  return (
    <section></section>
  )
}

export default RecentlyDownFile