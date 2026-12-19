import styles from './Header.module.css';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { useNavigate } from "react-router-dom";
import React, { useContext, useState } from 'react';
import { UserContext } from '../../../Context/UserContext';
import { useLanguage } from '../../../Context/LanguageContext';
import LanguageSelector from '../../Language/LanguageSelector';
import PatientLanguageAssistantModal from '../../Language/PatientLanguageAssistantModal';
import AccountCircle from '@mui/icons-material/AccountCircle';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import Button from '@mui/material/Button';
import TranslateIcon from '@mui/icons-material/Translate';

const drawerWidth = 240;

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Header = ({ open, handleDrawerOpen, headerTitle }) => {
  const navigate = useNavigate();
  const { isLoggedIn, currentUser, signOutUser } = useContext(UserContext);
  const { t, language } = useLanguage();
  const [anchorEl, setAnchorEl] = useState(null);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const redirectToHome = () => {
    navigate("/");
  };

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleProfile = () => {
    handleClose();
    navigate("/profile");
  };

  const handleSignOut = () => {
    const role = currentUser?.userType;
    signOutUser();
    handleClose();
    if (role === "Doctor") navigate("/login/doctor");
    else if (role === "Admin") navigate("/login/admin");
    else navigate("/login/patient");
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'Admin': return '#ef4444';
      case 'Doctor': return '#0284c7';
      case 'Patient': return '#059669';
      default: return '#6b7280';
    }
  };

  return (
    <>
      <AppBar
        position="fixed"
        open={open}
        sx={{
          backgroundColor: '#ffffff',
          color: '#1e293b',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)',
          borderBottom: '1px solid #e2e8f0',
        }}
      >
        <Toolbar sx={{ minHeight: '68px', px: { xs: 2, sm: 3 } }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{
              marginRight: 2,
              color: '#0d9488',
              ...(open && { display: 'none' }),
            }}
          >
            <MenuIcon />
          </IconButton>

          <div
            onClick={redirectToHome}
            style={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              flexGrow: 1,
              userSelect: 'none'
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                backgroundColor: '#ecfdf5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
                color: '#0d9488',
                fontSize: '20px'
              }}
            >
              <i className="fa-solid fa-hospital"></i>
            </div>
            <div>
              <Typography
                variant="h6"
                noWrap
                component="div"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '1.05rem', md: '1.25rem' },
                  background: 'linear-gradient(135deg, #0d9488 0%, #047857 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.3px',
                  lineHeight: 1.2
                }}
              >
                {t('hospitalName')}
              </Typography>
              {currentUser?.userType === 'Patient' && (
                <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>
                  {t('patientPortal')}
                </div>
              )}
            </div>
          </div>

          {/* Multilingual Selector (English, Kannada, Hindi) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginRight: '16px' }}>
            <LanguageSelector variant="pills" />

            {/* Quick Language Assistant button for patients */}
            {currentUser?.userType === 'Patient' && (
              <Button
                variant="outlined"
                size="small"
                onClick={() => setAssistantOpen(true)}
                startIcon={<TranslateIcon sx={{ fontSize: 16 }} />}
                sx={{
                  display: { xs: 'none', md: 'inline-flex' },
                  textTransform: 'none',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: '#0d9488',
                  borderColor: '#a7f3d0',
                  backgroundColor: '#ecfdf5',
                  borderRadius: '20px',
                  px: 2,
                  py: 0.6,
                  '&:hover': {
                    backgroundColor: '#d1fae5',
                    borderColor: '#0d9488',
                  }
                }}
              >
                {t('openAssistant')}
              </Button>
            )}
          </div>

          {isLoggedIn && currentUser && (
            <div className={styles.accountIcon} style={{ display: 'flex', alignItems: 'center' }}>
              <IconButton
                size="medium"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleMenu}
                sx={{
                  p: 1,
                  borderRadius: 2,
                  '&:hover': { backgroundColor: '#f1f5f9' },
                }}
              >
                <AccountCircle sx={{ fontSize: 38, color: '#0d9488', mr: 1.5 }} />
                <div style={{ display: 'flex', flexDirection: "column", alignItems: "flex-start", textAlign: 'left' }}>
                  <span style={{ fontSize: '0.925rem', fontWeight: 600, color: '#1e293b', lineHeight: 1.2 }}>
                    {currentUser.firstName} {currentUser.lastName}
                  </span>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      color: getRoleBadgeColor(currentUser.userType),
                      marginTop: 2,
                      letterSpacing: '0.5px'
                    }}
                  >
                    {currentUser.userType}
                  </span>
                </div>
              </IconButton>

              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                PaperProps={{
                  elevation: 3,
                  sx: {
                    borderRadius: 2,
                    minWidth: 190,
                    mt: 1,
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
                  }
                }}
              >
                {currentUser?.userType === 'Patient' && (
                  <MenuItem
                    onClick={() => {
                      handleClose();
                      setAssistantOpen(true);
                    }}
                    sx={{ py: 1.2, gap: 1.5, color: '#0d9488', fontWeight: 600 }}
                  >
                    <TranslateIcon sx={{ fontSize: 18 }} /> {t('openAssistant')}
                  </MenuItem>
                )}
                <MenuItem onClick={handleProfile} sx={{ py: 1.2, gap: 1.5 }}>
                  <i className="fa-solid fa-user-circle text-muted"></i> {t('profile')}
                </MenuItem>
                <MenuItem 
                  onClick={() => {
                    handleClose();
                    navigate('/home');
                  }} 
                  sx={{ py: 1.2, gap: 1.5 }}
                >
                  <i className="fa-solid fa-hospital text-muted"></i> Hospital Website
                </MenuItem>
                <MenuItem onClick={handleSignOut} sx={{ py: 1.2, gap: 1.5, color: '#ef4444' }}>
                  <i className="fa-solid fa-right-from-bracket"></i> {t('signOut')}
                </MenuItem>
              </Menu>
            </div>
          )}
        </Toolbar>
      </AppBar>

      <PatientLanguageAssistantModal
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />
    </>
  );
};

export default Header;
