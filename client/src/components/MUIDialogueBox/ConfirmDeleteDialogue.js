import * as React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import Button from '@mui/material/Button';

// Transistion element for the Dialogue Box
const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const ConfirmDeleteDialogue = (props) => {
    const handleClose = props.handleClose || props.handleToClose;
    const handleDelete = props.handleDelete || props.deleteFunction;
    const title = props.title || props.dialogueTitle || "Confirm Cancellation";
    const message = props.message || `Are you sure you want to delete / cancel this ${props.dialogueItemName || 'record'}?`;

    return (
        <Dialog
            open={props.open}
            TransitionComponent={Transition}
            keepMounted
            onClose={handleClose}
            aria-describedby="alert-dialog-slide-description"
            PaperProps={{
                sx: {
                    borderRadius: '16px',
                    p: 1,
                    minWidth: '320px',
                }
            }}
        >
            <DialogTitle sx={{ fontWeight: 700, color: '#0f172a' }}>{title}</DialogTitle>
            <DialogContent>
                <DialogContentText id="alert-dialog-slide-description" sx={{ color: '#475569' }}>
                    {message}
                </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
                <Button onClick={handleClose} sx={{ textTransform: 'none', color: '#64748b' }}>
                    Cancel
                </Button>
                <Button
                    onClick={handleDelete}
                    variant="contained"
                    color="error"
                    sx={{ textTransform: 'none', borderRadius: '8px' }}
                >
                    Confirm
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ConfirmDeleteDialogue;