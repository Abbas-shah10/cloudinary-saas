import React, { useState, useEffect, useCallback } from "react";
import {} from "next-cloudinary";
import dayjs from "dayjs";
import realtiveTime from "dayjs/plugin/relativeTime";

dayjs.extend(realtiveTime);

interface VideoCardProps {
  video: "";
  onDownload: () => void;
}

const VideoCard = () => {
  return <div></div>;
};

export default VideoCard;
