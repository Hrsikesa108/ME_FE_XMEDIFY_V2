import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

function AutohideSnackbar({ open, message, handleClose }) {

  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={handleClose}
    >

      <Alert severity="success">
        {message}
      </Alert>

    </Snackbar>
  );
}

export default AutohideSnackbar;