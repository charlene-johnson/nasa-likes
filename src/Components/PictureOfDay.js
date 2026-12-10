import React, { useState, useEffect } from "react";
import axios from "axios";
import PictureInfo from "./PictureInfo";
import Loader from "react-loader-spinner";
import { makeStyles } from "@mui/styles";
import dayjs from 'dayjs';


const useStyles = makeStyles(() => ({
  keySpinner: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "20%",
    fontFamily:"Orbitron",
    fontSize:"1.5em"
  },
}));

export default function PictureOfDay(props) {
  const classes = useStyles();
  const [picture, setPicture] = useState([]);
  const { date } = props;
  const [isLoading, setIsLoading] = useState(false);
  let selectDate = dayjs(date, "ddd MMM DD YYYY HH:mm:ss Z-HHmm");
  let formatDate = selectDate.format("YYMMDD");

  useEffect(() => {
    setIsLoading(true);
    axios
      .get(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/${formatDate}`)
      .then((response) => {
        setPicture(response.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .then(() => {
        setIsLoading(false);
      });
  }, [formatDate]);

  let mediaType = picture.media_type;
  let videoSrc = picture.hdurl || picture.url;

  const isPlaceHolder =
    !videoSrc ||
    /nasa[-_]?logo|news-thumbnail|meatball|default|placeholder|image-article/i.test(
    videoSrc,
  );



  if ((mediaType === "video" || isPlaceHolder) && picture.explanation) {
    const ytMatch = picture.explanation.match(
      /https?:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]+)/,
    );
    const vimeoMatch = picture.explanation.match(
      /https?:\/\/(?:www\.)?vimeo\.com\/(\d+)/,
    );
    const dmMatch = picture.explanation.match(
      /https?:\/\/(?:www\.)?dailymotion\.com\/video\/([a-zA-Z0-9]+)/,
    );
    const mp4Match = picture.explanation.match(
      /https?:\/\/[^\s"'<>]+\.(?:mp4|webm)/i,
    );

    if (ytMatch && ytMatch[1]) {
      videoSrc = 'https://youtube.com/embed/' + ytMatch[1];
      mediaType = "video";
    } else if (vimeoMatch && vimeoMatch[1]) {
      videoSrc = "https://vimeo.com" + vimeoMatch[1];
      mediaType = 'video';
    } else if (dmMatch && dmMatch[1]) {
      videoSrc = "https://dailymotion.com" + dmMatch[1];
      mediaType = 'video';
    } else if (mp4Match && mp4Match[0]) {
      videoSrc = mp4Match[0];
      mediaType = 'video';
    }
  }

  if (mediaType === "image" && videoSrc) {
    videoSrc = videoSrc.split("/jcr:content")[0].split("?")[0];
  }

  return (
    <div>
      {!isLoading && picture ? (
        <PictureInfo
          date={picture.date}
          title={picture.title}
          image={videoSrc}
          articleUrl={picture.url}
          thumbnail={picture.thumbnail_url}
          media={mediaType}
          explanation={
            picture.explanation
              ? picture.explanation.replace(/<[^>]*>?/gm, '')
              : ''
          }
        />
      ) : (
        <div className={classes.keySpinner}>
          <Loader type='Puff' color='#800080' height='60' width='60' />
          <p>Loading!</p>
        </div>
      )}
    </div>
  );
}
