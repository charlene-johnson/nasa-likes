import React, { useState, useEffect } from "react";
import ToggleHearts from "./ToggleHearts";
import { Button, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";

const useStyles = makeStyles((theme) => ({
  button: {
    ...theme.typography.buttons,
    fontFamily: "Orbitron",
    padding: "0.7em",
    fontSize: "1.5em",
    width: "3.2em",
    height: "3.2em",
    background: theme.palette.primary.mainGradient,
    border: "2px solid pink",
    "&:hover": {
      background: theme.palette.secondary.mainGradient,
    },
    [theme.breakpoints.down("sm")]: {
      width: "2.5em",
      height: "2.5em",
      padding:"33px"
    },
  },
}));

const Likes = ({date}) => {
  const classes = useStyles();

  const [likedDates, setLikedDates] = useState(() => {
    const saved = window.localStorage.getItem("likedDates");
    return saved ? JSON.parse(saved) : [];
  });

  const liked = likedDates.includes(date);

  const handleChangeHeart = () => {
    setLikedDates((prevDates) => {
      if (prevDates.includes(date)) {
        return prevDates.filter((d) => d !== date);
      } else {
        return [...prevDates, date];
      }
    });
  };

  useEffect(() => {
    window.localStorage.setItem("likedDates", JSON.stringify(likedDates));
  }, [likedDates]);

  return (
    <Button
      className={classes.button}
      variant="contained"
      onClick={handleChangeHeart}
    >
      <Typography style={{ fontFamily: "Orbitron" }}>
        <ToggleHearts liked={liked}/>
      </Typography>
    </Button>
  );
};

export default Likes;
