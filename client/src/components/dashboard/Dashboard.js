import Header from "../Layout/Header/Header";
import Sidebar from "../Layout/Sidebar/Sidebar";
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import { Outlet, useNavigate } from "react-router-dom";
import { UserContext } from '../../Context/UserContext';
import React, { useContext, useEffect } from 'react';

const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
}));

export default function Dashboard() {
    const [open, setOpen] = React.useState(false);

    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };

    const { currentUser, signInUser, isLoggedIn } = useContext(UserContext);
    const navigate = useNavigate();
    useEffect(() => {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("currentUser");
        if (!token || !storedUser) {
            navigate("/login");
        }
    }, [isLoggedIn, navigate]);

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
            <CssBaseline />
            <Header open={open} handleDrawerOpen={handleDrawerOpen} headerTitle="Dashboard" />
            <Sidebar open={open} handleDrawerClose={handleDrawerClose} handleDrawerOpen={handleDrawerOpen} />
            <Box component="main" sx={{ flexGrow: 1, width: '100%', overflowX: 'hidden' }}>
                <DrawerHeader />
                <Outlet />
            </Box>
        </Box>
    );
}
