'use client';

import { Box, Typography, Link as MuiLink, IconButton, useMediaQuery, Button } from '@mui/material';
import Grid from '@mui/material/Grid';
import Image from 'next/image';
import Link from 'next/link';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import InstagramIcon from '@mui/icons-material/Instagram';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import { useTheme } from '@mui/material/styles';
import { hover } from 'framer-motion';

export default function Footer() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Box
      sx={{
        backgroundColor: 'black',
        mt: 4,
        py: { xs: 6, md: 4 },
        px: { xs: 3, md: 10 },
        color: 'white',
      }}
    >
      <Grid
        container
        spacing={4}
        direction={isMobile ? 'column' : 'row'}
        justifyContent="space-between"
        alignItems={isMobile ? 'center' : 'flex-start'}
        textAlign={isMobile ? 'center' : 'left'}
      >
        {/* Logo and Description */}
        <Grid item xs={12} md={3} component={'div' as any}>
          <Box display="flex" flexDirection="column" alignItems={isMobile ? 'center' : 'flex-start'}>
            <Image 
             src="/diacWhite.png" 
             alt="Company Logo" 
             width={150}
             height={40} 
            />
            <Typography variant="body2" sx={{ mt: 2, maxWidth: 300, lineHeight: 2 }}>
             DIAC is a premier Industrial Automation and Robotics training institute in Delhi/NCR. We offer comprehensive courses in PLC, SCADA, HMI, VFD, and Industrial Robotics, designed to equip students with the skills needed to excel in the automation industry.
            </Typography>
          </Box>
        </Grid>

        {/* Quick Links */}
        <Grid item xs={12} md={3} component={'div' as any}>
          <Typography variant="h6" sx={{ color: 'orange', mb: 2, fontWeight: 600 }}>
            Job Oriented Courses
          </Typography>
          <Box display="flex" flexDirection="column" gap={1} >
            <Link href="/courses/industrial-automation-training" passHref>
              <MuiLink underline="none" color="white" sx={{ "&:hover": {textDecoration:'underline' } }}>Industrial Automation</MuiLink>
            </Link>
            <Link href="/courses/summer-winter-training" passHref>
              <MuiLink underline="none" color="white" sx={{ "&:hover": {textDecoration:'underline' } }}>Summer/Winter Training</MuiLink>
            </Link>
            <Link href="/courses/scada-and-hmi" passHref>
              <MuiLink underline="none" color="white" sx={{ "&:hover": {textDecoration:'underline' } }}>SCADA & HMI Training</MuiLink>
            </Link>
            <Link href="/courses/drives-motors" passHref>
              <MuiLink underline="none" color="white" sx={{ "&:hover": {textDecoration:'underline' } }}>Drives & Motors</MuiLink>
            </Link>
            <Link href="/courses/plc-training" passHref>
              <MuiLink underline="none" color="white" sx={{ "&:hover": {textDecoration:'underline' } }}>PLC Training</MuiLink>
            </Link>
          </Box>
        </Grid>

        {/* Quick Links */}
        <Grid item xs={12} md={3} component={'div' as any}>
          <Typography variant="h6" sx={{ color: 'orange', mb: 2, fontWeight: 600 }}>
            Professional Courses
          </Typography>
          <Box display="flex" flexDirection="column" gap={1} >
            <Link href="/courses/robotics" passHref>
              <MuiLink underline="none" color="white" sx={{ "&:hover": {textDecoration:'underline' } }}>Robotics</MuiLink>
            </Link>
            <Link href="/courses/servo-motor" passHref>
              <MuiLink underline="none" color="white" sx={{ "&:hover": {textDecoration:'underline' } }}>Servo Motors</MuiLink>
            </Link>
            <Link href="/courses/panel-designing-autocad" passHref>
              <MuiLink underline="none" color="white" sx={{ "&:hover": {textDecoration:'underline' } }}>Panel Designing & AutoCAD</MuiLink>
            </Link>
             <Link href="/courses/dcs-training" passHref>
              <MuiLink underline="none" color="white" sx={{ "&:hover": {textDecoration:'underline' } }}>DCS Training</MuiLink>
            </Link>
            <Link href="/courses/process-instrumentation" passHref>
              <MuiLink underline="none" color="white" sx={{ "&:hover": {textDecoration:'underline' } }}>Process Instrumentation</MuiLink>
            </Link>
          </Box>
        </Grid>

        {/* Social Media */}
        <Grid item xs={12} md={3} component={'div' as any}>
          <Typography variant="h6" sx={{ color: 'orange', mb: 2, fontWeight: 600 }}>
            Follow Us
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 2 }}>
            <PhoneIcon fontSize="small" sx={{ mr: 1 }} /> HR: +91 97112 87737
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 2 }}>
            <EmailIcon fontSize="small" sx={{ mr: 1 }} /> Mail: training@diac.co.in
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 2, maxWidth:350}}>
            <LocationOnIcon fontSize="small" sx={{ mr: 1}} />
              Noida Sector- 2 Nearest Mtero sector 15<br />Uttar Pradesh, India - 201301
          </Typography>

          <Box display="flex" justifyContent={isMobile ? 'center' : 'flex-start'} gap={2}>
            <IconButton
              component="a"
              href="https://www.linkedin.com/company/velocity-automation/posts/?feedView=all"
              target="_blank"
              aria-label="LinkedIn"
              sx={{
                color: 'white',
                transition: 'transform 0.3s, color 0.3s',
                '&:hover': {
                  transform: 'scale(1.2)',
                  color: '#0A66C2',
                },
              }}
            >
              <LinkedInIcon />
            </IconButton>
            <IconButton
              component="a"
              href="https://wa.me/919818293887"
              target="_blank"
              aria-label="WhatsApp"
              sx={{
                color: 'white',
                transition: 'transform 0.3s, color 0.3s',
                '&:hover': {
                  transform: 'scale(1.2)',
                  color: '#25D366',
                },
              }}
            >
              <WhatsAppIcon />
            </IconButton>
            <IconButton
              component="a"
              href="https://instagram.com"
              target="_blank"
              aria-label="Instagram"
              sx={{
                color: 'white',
                transition: 'transform 0.3s, color 0.3s',
                '&:hover': {
                  transform: 'scale(1.2)',
                  color: '#E1306C',
                },
              }}
            >
              <InstagramIcon />
            </IconButton>
          </Box>
        </Grid>
      </Grid>

      {/* Footer Bottom */}
      <Box
        sx={{
          textAlign: 'center',
          mt: 4,
          pt: 2,
          borderTop: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <Typography variant="body2" mt={1}>
          © {new Date().getFullYear()} DIAC. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}
