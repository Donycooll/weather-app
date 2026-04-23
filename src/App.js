import "./App.css";
import axios from "axios";
import moment from "moment/moment";
import "moment/locale/ar";

import Card from "@mui/material/Card";
import Container from "@mui/material/Container";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Skeleton from "@mui/material/Skeleton";

import CloudIcon from "@mui/icons-material/Cloud";
import { useEffect, useState } from "react";

const theme = createTheme({
  typography: {
    fontFamily: "changa",
  },
});

let cancelAxios = null;

function App() {
  // const date = new Date().toLocaleDateString();
  const date = moment().locale("ar").format("LL");

  const data =
    "https://api.openweathermap.org/data/2.5/weather?lat=15.45&lon=36.40&appid=fad65eb58b4a841ec611428fe8c0ee13";
  const convertionRate = 272.15;

  const [temp, setTemp] = useState({
    current: null,
    min: null,
    max: null,
    description: null,
    icon: null,
  });

  useEffect(() => {
    axios
      .get(data, {
        cancelToken: new axios.CancelToken((c) => {
          cancelAxios = c;
        }),
      })
      .then((res) => {
        setTemp({
          current: Math.round(res.data.main.temp - convertionRate),
          min: Math.round(res.data.main.temp_min - convertionRate),
          max: Math.round(res.data.main.temp_max - convertionRate),
          description: res.data.weather[0].description,
          icon: `https://openweathermap.org/img/wn/${res.data.weather[0].icon}@2x.png`,
        });
      })
      .catch((err) =>
        setTemp({
          current: null,
          min: null,
          max: null,
          description: null,
          icon: null,
        }),
      );

    return () => cancelAxios();
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <Container
          maxWidth="sm"
          style={{
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          {/* mother container */}
          <Card
            style={{
              backgroundColor: "#000071",
              color: "white",
              padding: "20px",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
              width: "90%",
            }}
          >
            {/* main content */}
            <Stack direction={"column"} style={{ direction: "rtl" }}>
              {/* city and date */}
              <Stack
                direction={"row"}
                gap={2}
                alignItems={"center"}
                justifyContent={"space-between"}
              >
                <Typography variant="h2" textAlign={"start"}>
                  كسلا
                </Typography>
                <Card style={{ padding: "5px 10px" }}>
                  <Typography style={{ color: "#00008b" }}>{date}</Typography>
                </Card>
              </Stack>
              {/* == city and date == */}
              <hr style={{ width: "100%" }} />
              {/* weather details */}
              <Stack direction={"row"} justifyContent={'space-between'} alignItems={"center"}>
                {/* temperature and conditions */}
                <Stack alignItems={"start"}>
                  <Stack direction={"row"} gap={2} alignItems={"center"}>
                    {temp.current ? (
                      <Typography variant="h1">{temp.current}</Typography>
                    ) : (
                      <Skeleton variant="rounded" width={100} height={100} />
                    )}
                    {temp.icon ? (
                      <img src={temp.icon} alt="Weather icon" />
                    ) : (
                      <Skeleton
                        variant="circular"
                        width={70}
                        height={70}
                        sx={{ mr: 3.5 }}
                      />
                    )}
                  </Stack>
                  {temp.description ? (
                    <Typography>{temp.description}</Typography>
                  ) : (
                    <Skeleton
                      variant="rounded"
                      width={100}
                      height={20}
                      sx={{ margin: "8.5px 0 " }}
                    />
                  )}
                  {/* temperature range */}
                  <Stack direction={"row"} gap={1.5}>
                    <Typography sx={{ display: "flex", alignItems: "center" }}>
                      الصغرى :{" "}
                      {temp.min ? (
                        temp.min
                      ) : (
                        <Skeleton
                          variant="rounded"
                          width={16}
                          height={20}
                          sx={{ display: "inline-block", mr: 0.5 }}
                        />
                      )}
                    </Typography>
                    <Typography>|</Typography>
                    <Typography sx={{ display: "flex", alignItems: "center" }}>
                      الكبرى :{" "}
                      {temp.max ? (
                        temp.max
                      ) : (
                        <Skeleton
                          variant="rounded"
                          width={16}
                          height={20}
                          sx={{ display: "inline-block", mr: 0.5 }}
                        />
                      )}
                    </Typography>
                  </Stack>
                  {/* == temperature range == */}
                </Stack>
                {/* == temperature and conditions == */}
                {/* cloud icon */}
                <Stack alignItems={"end"}>
                  <CloudIcon sx={{ fontSize: 100 }} />
                </Stack>
                {/* == cloud icon == */}
              </Stack>
              {/* == weather details == */}
            </Stack>
            {/* == main content == */}
          </Card>
          {/* == mother container == */}
        </Container>
      </div>
    </ThemeProvider>
  );
}

export default App;
