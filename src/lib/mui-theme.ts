import { createTheme } from "@mui/material/styles";

export const getTheme = (mode: "light" | "dark") =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#13c8ec",
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            // Cho phép Tailwind quản lý background, MUI chỉ hỗ trợ
            backgroundColor: "inherit",
          },
        },
      },
    },
  });
