import React from "react";
import { styled } from "@mui/material/styles";
import { Dialog, DialogContent, IconButton, Box } from "@mui/material";
import { Icon } from "@iconify/react";

const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: "24px",
    maxWidth: "900px",
    width: "90%",
    height: "80vh",
    maxHeight: "700px",
    overflow: "hidden",
    padding: 0,
  },
  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    backdropFilter: "blur(4px)",
  },
  "& .MuiDialog-container": {
    overflow: "hidden",
  },
}));

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  right: 8,
  top: 8,
  color: "rgba(0, 0, 0, 0.6)",
  backgroundColor: "rgba(255, 255, 255, 0.9)",
  backdropFilter: "blur(10px)",
  zIndex: 1000,
  width: 40,
  height: 40,
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 1)",
    color: "rgba(0, 0, 0, 0.8)",
  },
}));

const CalendlyPopup = ({ open, onClose }) => {
  return (
    <StyledDialog open={open} onClose={onClose} maxWidth={false}>
      <CloseButton onClick={onClose}>
        <Icon icon="mdi:close" width={24} height={24} />
      </CloseButton>

      <DialogContent sx={{ p: 0, height: "100%" }}>
        <Box
          component="iframe"
          src="https://calendly.com/sheikhethar?embed_domain=ethicalbacklinks.com&embed_type=PopupWidget"
          width="100%"
          height="100%"
          sx={{
            border: "none",
            borderRadius: "24px",
          }}
        />
      </DialogContent>
    </StyledDialog>
  );
};

export { CalendlyPopup };
