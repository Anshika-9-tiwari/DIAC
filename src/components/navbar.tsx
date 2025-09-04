'use client';

import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Container,
  useMediaQuery,
  useTheme,
  Collapse,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Image from 'next/image';
import Link from 'next/link';
// import HeaderTop from './headertop';

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEls, setAnchorEls] = useState<{ [key: string]: HTMLElement | null }>({});
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState<{ [key: string]: boolean }>({});

  const navItems = [
    { label: 'Home', link: '/' },
    { label: 'About Us', link: '/about-us' },
    {
      label: 'Courses',
      subItems: [
        { label: 'All Courses', link: '/courses' },
        { label: 'Industrial Automation Training', link: '/courses/industrial-automation-training' },
        { label: 'Process Instrumentation', link: '/courses/process-instrumentation' },
        { label: 'Drives & Motors', link: '/courses/drives-motors' },
        { label: 'PLC Networking', link: '/courses/plc-networking' },
        { label: 'PLC Training', link: '/courses/plc-training' },
        { label: 'Summer/Winter Training', link: '/courses/summer-winter-training' },
        { label: 'Panel Designing & AutoCAD', link: '/courses/panel-designing-autocad' },
        { label: 'DCS Training', link: '/courses/dcs-training' },
        { label: 'SCADA & HMI', link: '/courses/scada-and-hmi' },
        { label: 'Servo & Motor', link: '/courses/servo-motor' },
        { label: 'Robotics', link: '/courses/robotics' },
      ]
    },
    { label: 'Corporate Training', link: '/corporate-training' },
    { label: 'Placement', link: '/placement' },
    { label: 'blogs', link: '/blogs' },
    
    { label: 'Contact', link: '/contact' }
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMobileDropdownToggle = (itemLabel: string) => {
    setMobileDropdownOpen((prev) => ({
      ...prev,
      [itemLabel]: !prev[itemLabel],
    }));
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        bgcolor: '#fff',
        color: 'black',
        boxShadow: 5,
        top: 0,
        zIndex: 1100,
        
      }}
    >
      {/* <HeaderTop /> */}
      {/* Main Navbar */}
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ px: 0, py: 1 }}>
            <Image
              src="/diacred.png"
              alt="Logo"
              width={180}
              height={40}
              style={{ objectFit: 'contain' }}
            />
          </Box>

          {isMobile ? (
            <IconButton
              color="inherit"
              onClick={handleDrawerToggle}
              sx={{ ml: 2 }}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Box sx={{ display: 'flex', gap: 1 }}>
              {navItems.map((item) => (
                <Box
                  key={item.label}
                  onMouseEnter={(e) =>
                    item.subItems &&
                    setAnchorEls((prev) => ({
                      ...prev,
                      [item.label]: e.currentTarget,
                    }))
                  }
                  onMouseLeave={() =>
                    item.subItems &&
                    setAnchorEls((prev) => ({
                      ...prev,
                      [item.label]: null,
                    }))
                  }
                >
                  {item.subItems ? (
                    <>
                      <Button
                        id={item.label}
                        endIcon={<ExpandMoreIcon />}
                        sx={{ px: 2, color: 'maroon', fontWeight: '500' }}
                      >
                        {item.label}
                      </Button>
                      <Menu
                        anchorEl={anchorEls[item.label]}
                        open={Boolean(anchorEls[item.label])}
                        onClose={() =>
                          setAnchorEls((prev) => ({
                            ...prev,
                            [item.label]: null,
                          }))
                        }
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                        disableAutoFocusItem
                        MenuListProps={{
                          onMouseEnter: () =>
                            setAnchorEls((prev) => ({
                              ...prev,
                              [item.label]: document.getElementById(item.label),
                            })),
                          onMouseLeave: () =>
                            setAnchorEls((prev) => ({
                              ...prev,
                              [item.label]: null,
                            })),
                        }}
                        sx={{
                          '& .MuiPaper-root': {
                            minWidth: 200,
                            borderRadius: 2,
                            boxShadow: 3,
                          },
                        }}
                      >
                        {item.subItems.map((subItem) => (
                          <MenuItem
                            key={subItem.label}
                            component={Link}
                            href={subItem.link}
                            onClick={() =>
                              setAnchorEls((prev) => ({
                                ...prev,
                                [item.label]: null,
                              }))
                            }
                            sx={{
                              color: 'gray',
                              textTransform: 'none',
                              '&:hover': {
                                backgroundColor: '#f0f0f0',
                                color: 'blue',
                              },
                            }}
                          >
                            {subItem.label}
                          </MenuItem>
                        ))}
                      </Menu>
                    </>
                  ) : item.label === 'Contact' ? (
                    <Button
                      component={Link}
                      href={item.link}
                      variant="contained"
                      color="error"
                      sx={{ px: 3, ml: 2, borderRadius: '20px', textTransform: 'none'}}
                    >
                      Contact
                    </Button>
                  ) : (
                    <Button
                      component={Link}
                      href={item.link}
                      sx={{ px: 2, color: 'black', ":hover":{color:"blue"}}}
                    >
                      {item.label}
                    </Button>
                  )}
                </Box>
              ))}
            </Box>
          )}
        </Toolbar>
      </Container>

      {/* Mobile Dropdown */}
      {isMobile && mobileOpen && (
        <Box sx={{ width: '100%', bgcolor: '#fefefe', px: 2, pb: 2 }}>
          {navItems.map((item) => (
            <Box key={item.label}>
              {item.subItems ? (
                <>
                  <Button
                    fullWidth
                    onClick={() => handleMobileDropdownToggle(item.label)}
                    endIcon={<ExpandMoreIcon />}
                    sx={{ justifyContent: 'flex-start', py: 1 }}
                  >
                    {item.label}
                  </Button>
                  <Collapse in={mobileDropdownOpen[item.label]}>
                    <Box sx={{ pl: 2 }}>
                      {item.subItems.map((subItem) => (
                        <Button
                          key={subItem.label}
                          component={Link}
                          href={subItem.link}
                          onClick={() => setMobileOpen(false)}
                          sx={{
                            display: 'block',
                            textAlign: 'left',
                            width: '100%',
                            py: 1,
                            color: 'black'
                          }}
                        >
                          {subItem.label}
                        </Button>
                      ))}
                    </Box>
                  </Collapse>
                </>
              ) : (
                <Button
                  component={Link}
                  href={item.link}
                  fullWidth
                  variant={item.label === 'Contact' ? 'contained' : 'text'}
                  color={item.label === 'Contact' ? 'error' : 'inherit'}
                  onClick={() => setMobileOpen(false)}
                  sx={{
                    justifyContent: 'flex-start',
                    py: 1,
                    color: item.label === 'Contact' ? 'white' : 'black',
                    borderRadius: item.label === 'Contact' ? '20px' : 0,
                    mt: item.label === 'Contact' ? 1 : 0
                  }}
                >
                  {item.label}
                </Button>
              )}
            </Box>
          ))}
        </Box>
      )}
    </AppBar>
  );
};

export default Navbar;
